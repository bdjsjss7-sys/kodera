#!/usr/bin/env python3
"""Import public catalogue metadata, not PDF contents. Review candidates before publication.
Usage: python scripts/import-range-catalog.py
Requires requests and beautifulsoup4. No authentication or access-control bypass.
"""
import json,re,time
from pathlib import Path
from urllib.parse import urljoin,urlparse
import requests
from bs4 import BeautifulSoup
ROOT=Path(__file__).resolve().parents[1]
TARGET=ROOT/"src/lib/range-manuals.ts"
# Explicit electric appliance categories; ambiguous entries stay in a review file.
START=["https://www.manualza.com/device/electric-stove","https://www.manualza.com/device/elektroplita","https://www.manualza.com/device/induction-stove"]
s=requests.Session()
s.headers["User-Agent"]="Codera catalog metadata review (manual links only)"
def norm(x):
    return re.sub(r"[^a-zа-я0-9]","",x.lower().replace("ё","е"))
def read_page(url):
    time.sleep(1.5)
    res=s.get(url,timeout=25)
    res.raise_for_status()
    return BeautifulSoup(res.text,"html.parser")
def allowed(url):
    return urlparse(url).netloc=="www.manualza.com"
queue=list(START)
seen=set()
rows={}
while queue and len(seen)<80:
    url=queue.pop(0)
    if url in seen or not allowed(url): continue
    seen.add(url)
    try: soup=read_page(url)
    except requests.RequestException as e:
        print("Unavailable:",url,str(e));continue
    for heading in soup.select("h3"):
        a=heading.find("a",href=True)
        if not a: continue
        model=a.get_text(" ",strip=True)
        if not model or len(model)>100: continue
        node=heading.parent
        for _ in range(4):
            if node is None: break
            links=node.find_all("a",href=True)
            brandlinks=[v for v in links if "/brand/" in v["href"] and v.get_text(strip=True)]
            if brandlinks:
                brand=brandlinks[0].get_text(" ",strip=True)
                document=urljoin(url,a["href"])
                if allowed(document):
                    rows[norm(brand)+":"+norm(model)]={"brand":brand,"model":model,"catalog":document,"sourcePage":url}
                break
            node=node.parent
    for a in soup.select("a[href]"):
        href=urljoin(url,a["href"])
        label=a.get_text(" ",strip=True)
        if allowed(href) and (label.isdigit() or label in ("Следующая","Далее","›","»")) and any(urlparse(x).path==urlparse(href).path for x in START) and href not in seen and href not in queue:
            queue.append(href)
out=ROOT/"range-import-review.json"
out.write_text(json.dumps(list(rows.values()),ensure_ascii=False,indent=2),encoding="utf-8")
print("Candidates:",len(rows),"pages visited:",len(seen),"review file:",out)
print("No automatic publication: check freestanding type, model spelling and document language before merging.")
