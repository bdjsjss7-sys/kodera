"""Audit Codera's prerendered pages without opening thousands of browser tabs."""

import argparse
from collections import Counter, defaultdict, deque
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.error import HTTPError, URLError
from urllib.parse import quote, unquote, urljoin, urlsplit
from urllib.request import HTTPRedirectHandler, build_opener
import xml.etree.ElementTree as ET


def canonical_path(path):
    return "/" if path == "/" else unquote(path).rstrip("/") + "/"


def canonical_url(origin, path):
    return origin + quote(canonical_path(path), safe="/")


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.headings = []
        self.attributes = {}
        self.canonicals = []
        self.links = set()
        self.ids = set()
        self.images = set()
        self.schema = []
        self.body_text = []
        self.capture = ""
        self.text = ""
        self.in_body = False
        self.skip = False

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if tag == "body":
            self.in_body = True
        if tag == "meta":
            key = values.get("name") or values.get("property")
            if key and (values.get("name") or key.startswith("og:")):
                self.attributes[key.lower()] = values.get("content") or ""
        if tag == "link" and "canonical" in (values.get("rel") or "").lower().split():
            self.canonicals.append(values.get("href"))
        if tag == "a" and values.get("href"):
            self.links.add(values["href"])
        if tag == "img" and values.get("src"):
            self.images.add(values["src"])
        if values.get("id"):
            self.ids.add(values["id"])
        if tag in {"script", "style"}:
            self.skip = True
        if tag in {"title", "h1", "h2", "h3"} or (tag == "script" and values.get("type") == "application/ld+json"):
            self.capture = tag
            self.text = ""

    def handle_endtag(self, tag):
        if tag in {"script", "style"}:
            self.skip = False
        if tag == "body":
            self.in_body = False
        if tag != self.capture:
            return
        value = self.text.strip()
        if tag == "title":
            self.attributes["title"] = value
        elif tag == "script":
            self.schema.append(value)
        else:
            self.headings.append((tag, " ".join(value.split())))
        self.capture = ""

    def handle_data(self, data):
        if self.capture:
            self.text += data
        if self.in_body and not self.skip and data.strip():
            self.body_text.append(data)


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


def fetch_status(origin, path):
    try:
        with build_opener(NoRedirect()).open(origin + quote(path, safe="/"), timeout=15) as response:
            return response.status
    except HTTPError as error:
        return error.code
    except (URLError, TimeoutError, ConnectionError):
        return None


def family(path):
    parts = path.strip("/").split("/")
    if parts[0] == "instrukcii":
        return "manual-model" if len(parts) == 3 else "manual-library"
    if parts[0] == "grodno":
        if len(parts) == 2:
            return "service"
        return "service-" + (parts[2] if len(parts) > 3 else "subsection")
    if parts[0] == "spravochnik":
        return "diagnostic-detail" if len(parts) > 2 else "diagnostic-guide"
    if parts[0] == "poleznoe":
        return "article" if len(parts) > 1 else "article-index"
    return "home" if path == "/" else "other"


def reachability(edges):
    depth = {"/": 0}
    queue = deque(depth)
    while queue:
        path = queue.popleft()
        for target in edges[path]:
            if target not in depth:
                depth[target] = depth[path] + 1
                queue.append(target)
    return depth


def audit(directory, origin, canonical_origin, baseline=()):
    server = directory / "server" / "app"
    manifest = json.loads((directory / "prerender-manifest.json").read_text())
    root_sitemap = ET.fromstring((server / "sitemap.xml.body").read_text())
    locations = [(element.text or "").strip() for element in root_sitemap.findall("{*}url/{*}loc")]
    pages = {}
    build_statuses = {}
    missing_artifacts = []
    endpoints = {"/sitemap.xml", "/robots.txt"}
    for route, manifest_entry in sorted(manifest["routes"].items()):
        if route.startswith("/_"):
            continue
        file = server / (("index" if route == "/" else route.strip("/")) + ".html")
        if not file.is_file():
            if (server / (route.strip("/") + ".body")).is_file():
                endpoints.add(route)
            elif manifest_entry.get("routeType") == "page":
                missing_artifacts.append(route)
            continue
        page = Page()
        page.feed(file.read_text())
        path = canonical_path(route)
        pages[path] = page
        meta = file.with_suffix(".meta")
        build_statuses[path] = json.loads(meta.read_text()).get("status", 200) if meta.is_file() else None

    paths = [*pages, *sorted(endpoints)]
    statuses = {}
    if origin:
        with ThreadPoolExecutor(max_workers=8) as pool:
            statuses = dict(zip(paths, pool.map(lambda path: fetch_status(origin, path), paths)))

    sitemap = set(locations)
    unique_values = defaultdict(list)
    content_fingerprints = defaultdict(list)
    inbound = Counter()
    edges = defaultdict(set)
    not_found = {}
    results = []
    errors = [{"issue": "missing-prerender-artifact", "path": path} for path in missing_artifacts]
    robot_references = re.findall(r"^\s*Sitemap:\s*(\S+)", (server / "robots.txt.body").read_text(), re.I | re.M)
    if (sitemap and robot_references != [canonical_origin + "/sitemap.xml"]) or any(
        reference != canonical_origin + "/sitemap.xml" for reference in robot_references
    ):
        errors.append({"issue": "robots-sitemap-reference", "target": robot_references})
    for duplicate, count in Counter(locations).items():
        if count > 1:
            errors.append({"issue": "duplicate-sitemap-url", "target": duplicate})
    for url in sitemap:
        target = urlsplit(url)
        if url != canonical_url(canonical_origin, target.path) or canonical_path(target.path) not in pages:
            errors.append({"issue": "invalid-sitemap-url", "target": url})
    for path in endpoints:
        if origin and statuses[path] != 200:
            errors.append({"issue": "endpoint-status", "target": path, "status": statuses[path]})

    if origin:
        probes = [
            "/grodno/remont-neizvestnoy-tehniki/",
            "/instrukcii/kofemashiny/nesuschestvuyuschaya-model-codera/",
            "/spravochnik/kofemashiny/nesuschestvuyuschiy-brend-codera/",
            "/poleznoe/nesuschestvuyuschaya-statya-codera/",
        ]
        for path in probes:
            not_found[path] = fetch_status(origin, path)
            if not_found[path] != 404:
                errors.append({"issue": "missing-page-status", "path": path, "status": not_found[path]})

    for path, page in pages.items():
        expected = canonical_url(canonical_origin, path)
        canonical = page.canonicals[0] if len(page.canonicals) == 1 else None
        robots = page.attributes.get("robots", "")
        indexable = not re.search(r"\b(?:noindex|none)\b", robots, re.I)
        heads = [title for tag, title in page.headings if tag == "h1"]
        warnings = []
        route_errors = []
        if build_statuses[path] not in {None, 200}:
            route_errors.append({"issue": "prerender-status", "status": build_statuses[path]})
        if origin and statuses[path] != 200:
            route_errors.append({"issue": "http-status", "status": statuses[path]})
        if canonical != expected:
            route_errors.append({"issue": "canonical", "expected": expected, "found": page.canonicals})
        if len(heads) != 1 or not heads[0]:
            route_errors.append({"issue": "h1", "found": heads})
        heading_levels = [int(tag[1]) for tag, _ in page.headings]
        if any(following > current + 1 for current, following in zip(heading_levels, heading_levels[1:])):
            warnings.append({"issue": "heading-level-gap"})
        if indexable != (expected in sitemap):
            route_errors.append({"issue": "sitemap-index-mismatch"})
        structured = []
        for source in page.schema:
            try:
                value = json.loads(source)
                structured.append(value)
                if canonical_origin != "https://codera.by" and re.search(r"https?://(?:www\.)?codera\.by(?:[/\s\"]|$)", source, re.I):
                    route_errors.append({"issue": "legacy-domain-in-json-ld"})
            except json.JSONDecodeError:
                route_errors.append({"issue": "invalid-json-ld"})
        if indexable and not structured:
            warnings.append({"issue": "missing-json-ld"})
        if indexable and not page.attributes.get("og:title"):
            warnings.append({"issue": "missing-og"})
        for key in ("title", "description"):
            value = page.attributes.get(key, "")
            if not value:
                (route_errors if indexable else warnings).append({"issue": "missing-" + key})
            else:
                unique_values[(key, value.casefold())].append(path)

        for href in page.links:
            target = urlsplit(urljoin(expected, href))
            if target.hostname in {"codera.by", "www.codera.by"} and target.netloc != urlsplit(canonical_origin).netloc:
                route_errors.append({"issue": "legacy-domain-in-link", "target": href})
            if target.scheme not in {"https", "http"} or target.netloc != urlsplit(canonical_origin).netloc:
                continue
            destination = canonical_path(target.path)
            if destination not in pages:
                if target.path not in endpoints and not (Path("public") / target.path.lstrip("/")).is_file():
                    route_errors.append({"issue": "missing-link", "target": href})
            else:
                if destination != path:
                    edges[path].add(destination)
                if unquote(target.path) != destination:
                    warnings.append({"issue": "noncanonical-link", "target": href})
                if target.fragment and unquote(target.fragment) not in pages[destination].ids:
                    warnings.append({"issue": "missing-static-anchor", "target": href})
        for src in page.images:
            target = urlsplit(urljoin(expected, src))
            if target.netloc == urlsplit(canonical_origin).netloc and not target.path.startswith("/_next/"):
                if not (Path("public") / unquote(target.path).lstrip("/")).exists():
                    route_errors.append({"issue": "missing-image", "target": src})

        for field in ("og:url", "og:image", "twitter:image"):
            value = page.attributes.get(field, "")
            if urlsplit(value).hostname in {"codera.by", "www.codera.by"} and canonical_origin != "https://codera.by":
                route_errors.append({"issue": "legacy-domain-in-" + field, "target": value})
        body = " ".join(" ".join(page.body_text).split())
        content_fingerprints[sha256(body.encode()).hexdigest()].append(path)
        route_family = family(path)
        if route_family == "manual-model":
            role = "model-search-only" if "Поиск инструкции: точный документ пока не подтверждён." in body else "model-with-document"
        elif route_family == "article" or route_family.startswith("diagnostic") or route_family in {"service-diagnostika", "service-neispravnosti"}:
            role = "editorial-reference"
        else:
            role = "navigation-or-service"
        if route_family == "service" and not re.search(r"гродно", " ".join(heads) + " " + page.attributes.get("title", ""), re.I):
            warnings.append({"issue": "missing-city-in-service-heading-and-title"})
        if re.search(r"^(404|страница не найдена)$", " ".join(heads), re.I):
            route_errors.append({"issue": "soft-404-heading"})
        if len(body.split()) < 20:
            warnings.append({"issue": "low-visible-text-count"})
        errors.extend({"path": path, **issue} for issue in route_errors)
        results.append({
            "path": path, "family": route_family, "content_role": role, "status": statuses.get(path), "canonical": canonical,
            "prerender_status": build_statuses[path],
            "robots": robots, "indexable": indexable, "in_sitemap": expected in sitemap,
            "title": page.attributes.get("title"), "description": page.attributes.get("description"),
            "headings": page.headings, "internal_link_count": sum(
                urlsplit(urljoin(expected, href)).netloc == urlsplit(canonical_origin).netloc
                for href in page.links),
            "image_count": len(page.images), "json_ld_count": len(structured),
            "visible_text_words": len(body.split()), "warnings": warnings,
            "errors": route_errors,
        })
    duplicates = [
        {"field": key, "paths": items}
        for (key, _), items in unique_values.items() if len(items) > 1
    ]
    for targets in edges.values():
        inbound.update(targets)
    depth = reachability(edges)
    orphans = [path for path in pages if path != "/" and not inbound[path]]
    duplicate_paths = {path for group in content_fingerprints.values() if len(group) > 1 for path in group}
    summaries = defaultdict(Counter)
    baseline_results = []
    baseline_paths = set(baseline)
    for result in results:
        path = result["path"]
        result["inbound_pages"] = inbound[path]
        result["depth_from_home"] = depth.get(path)
        result["same_static_text"] = path in duplicate_paths
        summaries[result["family"]]["pages"] += 1
        if result["indexable"]:
            summaries[result["family"]]["indexable"] += 1
        if path not in depth:
            summaries[result["family"]]["unreachable"] += 1
        if path in baseline_paths:
            baseline_results.append({key: result[key] for key in (
                "path", "family", "content_role", "inbound_pages", "depth_from_home", "same_static_text"
            )})
    return {
        "canonical_origin": canonical_origin, "http_checked": len(statuses),
        "endpoint_statuses": {path: statuses.get(path) for path in sorted(endpoints)},
        "page_count": len(pages), "sitemap_url_count": len(sitemap), "pages": results,
        "error_count": len(errors), "errors": errors,
        "warning_count": sum(len(item["warnings"]) for item in results),
        "duplicate_metadata": duplicates, "possible_orphans": orphans,
        "family_summary": summaries,
        "max_depth_from_home": max(depth.values()),
        "unreachable_from_home": sorted(set(pages) - set(depth)),
        "missing_page_probes": not_found,
        "previous_orphans": baseline_results,
        "missing_previous_orphans": sorted(baseline_paths - set(pages)),
        "same_static_text": [paths for paths in content_fingerprints.values() if len(paths) > 1],
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--build", type=Path, default=Path(".next"))
    parser.add_argument("--origin", help="Local Next.js production URL for HTTP verification")
    parser.add_argument("--output", type=Path, default=Path("qa-artifacts/seo"))
    parser.add_argument("--baseline", type=Path, help="Сохранённый report.json предыдущей проверки")
    parser.add_argument("--fail-on-errors", action="store_true")
    args = parser.parse_args()
    source = Path("src/lib/seo.ts").read_text()
    canonical_origin = re.search(r'export const siteUrl\s*=\s*"([^"]+)"', source)[1].rstrip("/")
    baseline = json.loads(args.baseline.read_text())["possible_orphans"] if args.baseline else ()
    report = audit(args.build, args.origin.rstrip("/") if args.origin else None, canonical_origin, baseline)
    args.output.mkdir(parents=True, exist_ok=True)
    (args.output / "report.json").write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n")
    lines = [
        "# Техническая проверка SEO", "",
        f"- Страницы в сборке — {report['page_count']}",
        f"- HTTP-проверки — {report['http_checked']}",
        f"- URL в sitemap — {report['sitemap_url_count']}",
        f"- Ошибки — {report['error_count']}",
        f"- Предупреждения — {report['warning_count']}",
        f"- Группы дублирующихся метаданных — {len(report['duplicate_metadata'])}",
        f"- Возможные страницы-сироты — {len(report['possible_orphans'])}",
        f"- Недостижимы с главной по HTML-ссылкам — {len(report['unreachable_from_home'])}",
        f"- Максимальная глубина переходов — {report['max_depth_from_home']}", "",
        f"- Прежних кандидатов теперь достижимо — {sum(row['depth_from_home'] is not None for row in report['previous_orphans'])}",
        f"- Классы прежних кандидатов — {dict(Counter(row['content_role'] for row in report['previous_orphans']))}",
        f"- Проверка отсутствующих URL — {report['missing_page_probes']}", "",
        f"- Группы с одинаковым статическим текстом — {len(report['same_static_text'])}", "",
        "Отсутствие входящей ссылки в статическом HTML и совпадение метаданных требуют редакционной проверки.",
        "Размер текста и наличие разметки сами по себе не подтверждают полезность страницы.", "",
        "## Ошибки по типам", "",
    ]
    lines.extend(f"- {issue} — {count}" for issue, count in Counter(
        error["issue"] for error in report["errors"]
    ).most_common())
    lines.extend(["", "Подробности по маршрутам приведены в [report.json](report.json)."])
    (args.output / "report.md").write_text("\n".join(lines) + "\n")
    print("\n".join(lines[:10]))
    return int(args.fail_on_errors and report["error_count"] != 0)


if __name__ == "__main__":
    raise SystemExit(main())
