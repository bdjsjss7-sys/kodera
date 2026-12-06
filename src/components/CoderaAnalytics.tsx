"use client";

import { useEffect, useState } from "react";
import styles from "./codera-analytics.module.css";

const consentKey = "codera.analytics.v1";
const consentLifetime = 180 * 24 * 60 * 60 * 1000;
const calculator = "#calculator, #calc, .dw-calculator, .hob-calc, .oven-calculator";
const contactForm = "#contact form, #contacts form, form[data-codera-lead]";

type Choice = "allow" | "deny" | null;
type GoogleTagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

function readChoice(): Choice {
  try {
    const record = JSON.parse(localStorage.getItem(consentKey) || "null");
    if (!record || typeof record.until !== "number" || record.until <= Date.now()) return null;
    return record.choice === "allow" || record.choice === "deny" ? record.choice : null;
  } catch {
    return null;
  }
}

function persistChoice(choice: Exclude<Choice, null>) {
  try {
    localStorage.setItem(consentKey, JSON.stringify({ choice, until: Date.now() + consentLifetime }));
  } catch {
    // When storage is unavailable, the choice applies to the current document.
  }
}

function eraseGoogleCookies() {
  const names = document.cookie.split(";").map(entry => entry.split("=")[0].trim())
    .filter(name => /^_ga(?:_|$)|^_gcl_/.test(name));
  for (const name of names) {
    document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
    if (location.hostname === "www.kodera.pro" || location.hostname === "kodera.pro") {
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=kodera.pro; SameSite=Lax; Secure`;
    }
  }
}

function stopGoogle(gaId: string) {
  const script = document.getElementById("codera-google-tag");
  if (!script) return;
  if (gaId) Reflect.set(window, `ga-disable-${gaId}`, true);
  script.remove();
  eraseGoogleCookies();
  // The downloaded third-party code may still have timers and listeners.
  // Replacing the document removes them after the stored consent changes.
  location.reload();
}

export function CoderaAnalytics({ measurementId, adsDestination }: { measurementId?: string; adsDestination?: string }) {
  const gaId = /^G-[A-Z0-9]+$/.test(measurementId ?? "") ? measurementId! : "";
  const ads = /^AW-\d+\/[A-Za-z0-9_-]+$/.test(adsDestination ?? "") ? adsDestination! : "";
  const adsId = ads.split("/")[0];
  const tagId = gaId || adsId;
  const [choice, setChoice] = useState<Choice>(null);

  useEffect(() => {
    if (!tagId) return;

    const timer = window.setTimeout(() => setChoice(readChoice()), 0);
    function synchronize(event: StorageEvent) {
      if (event.key !== consentKey && event.key !== null) return;
      const current = readChoice();
      if (current !== "allow") stopGoogle(gaId);
      setChoice(current);
    }

    window.addEventListener("storage", synchronize);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("storage", synchronize);
    };
  }, [gaId, tagId]);

  useEffect(() => {
    if (choice !== "allow" || !tagId) return;
    const google = window as GoogleTagWindow;
    google.dataLayer ??= [];
    google.gtag ??= function () {
      // The Google Tag snippet queues Arguments objects, rather than arrays.
      // eslint-disable-next-line prefer-rest-params
      google.dataLayer?.push(arguments);
    };
    if (gaId) Reflect.set(google, `ga-disable-${gaId}`, false);
    const tag = google.gtag;
    tag("consent", "default", {
      analytics_storage: gaId ? "granted" : "denied",
      ad_storage: adsId ? "granted" : "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    tag("js", new Date());

    // Keep custom events free of URL queries, fragments, referrers and form field values.
    const options = {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: location.origin + location.pathname,
      page_referrer: "",
    };
    if (gaId) tag("config", gaId, options);
    if (adsId) tag("config", adsId, options);

    const script = document.createElement("script");
    script.id = "codera-google-tag";
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(tagId);
    script.referrerPolicy = "no-referrer";
    document.head.append(script);

    const startedForms = new WeakSet<HTMLFormElement>();

    function event(name: string) {
      if (!gaId) return;
      tag("event", name, {
        send_to: gaId,
        page_location: location.origin + location.pathname,
        page_referrer: "",
      });
    }

    function onClick(click: MouseEvent) {
      if (!click.isTrusted || !(click.target instanceof Element)) return;
      const link = click.target.closest("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") ?? "";
      if (/^tel:/i.test(href)) event("phone_click");
      else if (/^#contacts?$/.test(href)) event("contact_section_click");
      else if (link.closest("#services") && /^\/grodno\/remont-[^/]+\/$/.test(href)) event("service_category_click");
    }

    function onFieldChange(change: Event) {
      if (!change.isTrusted || !(change.target instanceof Element)) return;
      const form = change.target.closest<HTMLFormElement>(contactForm);
      if (form && !startedForms.has(form)) {
        startedForms.add(form);
        event("lead_form_start");
      }
      if (change.type === "change" && change.target.closest(calculator)) event("calculator_used");
    }

    function onAccepted() {
      event("generate_lead");
      if (ads) tag("event", "conversion", {
        send_to: ads,
        page_location: location.origin + location.pathname,
        page_referrer: "",
      });
    }

    document.addEventListener("click", onClick);
    document.addEventListener("input", onFieldChange);
    document.addEventListener("change", onFieldChange);
    window.addEventListener("codera:lead-accepted", onAccepted);

    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("input", onFieldChange);
      document.removeEventListener("change", onFieldChange);
      window.removeEventListener("codera:lead-accepted", onAccepted);
      if (gaId) Reflect.set(google, `ga-disable-${gaId}`, true);
      script.remove();
    };
  }, [ads, adsId, choice, gaId, tagId]);

  if (!tagId) return null;
  return (
    <details className={styles.preferences}>
      <summary>Настройки аналитики</summary>
      <p>{ads ? "Разрешите Google измерять посещения и эффективность рекламы." : "Разрешите Google Analytics измерять взаимодействия с сайтом."} Управление доступно на каждой странице.</p>
      <div>
        <button type="button" aria-pressed={choice === "allow"} onClick={() => {
          persistChoice("allow");
          setChoice("allow");
        }}>Разрешить аналитику</button>
        <button type="button" aria-pressed={choice === "deny"} onClick={() => {
          persistChoice("deny");
          stopGoogle(gaId);
          setChoice("deny");
        }}>Отключить аналитику</button>
      </div>
    </details>
  );
}
