type GtagCommand = "js" | "config" | "event" | "consent";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (command: GtagCommand, ...args: unknown[]) => void;
    __ga4Initialized?: boolean;
    __ga4LastPage?: string;
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

const CONSENT_STORAGE_KEY = "portfolio_analytics_consent";
const RAW_MEASUREMENT_ID = (import.meta.env.VITE_GA_MEASUREMENT_ID || "G-KQNQQ7KCM8").trim();
export const GA_MEASUREMENT_ID = /^G-[A-Z0-9]+$/i.test(RAW_MEASUREMENT_ID) ? RAW_MEASUREMENT_ID : "";

const BLOCKED_PII_KEYS = new Set(["email", "name", "phone", "message", "address", "ip", "user_email", "full_name"]);

function hasBrowserPrivacySignal(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") return false;
  const dnt = navigator.doNotTrack === "1" || (window as unknown as { doNotTrack?: string }).doNotTrack === "1";
  const gpc = (navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
  return dnt || gpc;
}

export function getAnalyticsConsent(): "granted" | "denied" {
  if (typeof window === "undefined") return "denied";
  try {
    const stored = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (stored === "denied") return "denied";
    if (stored === "granted") return "granted";
  } catch {
    // Ignore storage access restrictions
  }
  return hasBrowserPrivacySignal() ? "denied" : "granted";
}

export function isAnalyticsEnabled(): boolean {
  return Boolean(GA_MEASUREMENT_ID) && getAnalyticsConsent() === "granted";
}

function ensureGtagStub() {
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer!.push(arguments);
    };
  }
}

function loadGtagScript() {
  if (!GA_MEASUREMENT_ID || typeof document === "undefined") return;
  if (document.querySelector('script[data-ga4="true"]')) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
  script.dataset.ga4 = "true";
  document.head.appendChild(script);
}

export function initAnalytics() {
  if (typeof window === "undefined" || !GA_MEASUREMENT_ID) return;
  if (window.__ga4Initialized) return;

  const consent = getAnalyticsConsent();
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = consent === "denied";

  if (consent === "denied") {
    return;
  }

  window.__ga4Initialized = true;
  ensureGtagStub();

  window.gtag!("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });

  window.gtag!("js", new Date());
  window.gtag!("config", GA_MEASUREMENT_ID, {
    send_page_view: false,
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  trackPageView();

  const scheduleLoad = () => loadGtagScript();
  if ("requestIdleCallback" in window) {
    window.requestIdleCallback(scheduleLoad, { timeout: 1500 });
  } else {
    setTimeout(scheduleLoad, 0);
  }
}

export function setAnalyticsConsent(granted: boolean) {
  if (typeof window === "undefined" || !GA_MEASUREMENT_ID) return;
  const state = granted ? "granted" : "denied";
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, state);
  } catch {
    // Ignore storage access restrictions
  }

  window[`ga-disable-${GA_MEASUREMENT_ID}`] = !granted;

  if (granted) {
    if (!window.__ga4Initialized) {
      initAnalytics();
    } else if (window.gtag) {
      window.gtag("consent", "update", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "granted",
      });
      trackPageView();
    }
  } else if (window.gtag) {
    window.gtag("consent", "update", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
    });
  }
}

export function trackPageView(customPath?: string) {
  if (typeof window === "undefined" || !isAnalyticsEnabled() || !window.gtag) return;
  const pagePath = customPath || window.location.pathname || "/";
  if (window.__ga4LastPage === pagePath) return;
  window.__ga4LastPage = pagePath;

  window.gtag("event", "page_view", {
    page_title: document.title,
    page_path: pagePath,
    page_location: `${window.location.origin}${pagePath}`,
  });
}

function sanitizeParams(params?: Record<string, string | number | boolean>) {
  if (!params) return undefined;
  const clean: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(params)) {
    if (!BLOCKED_PII_KEYS.has(k.toLowerCase())) {
      clean[k] = v;
    }
  }
  return clean;
}

export function trackEvent(eventName: string, params?: Record<string, string | number | boolean>) {
  if (typeof window === "undefined" || !isAnalyticsEnabled() || !window.gtag) return;
  window.gtag("event", eventName, sanitizeParams(params));
}

export function trackOutboundProfile(platform: "github" | "linkedin", location: string) {
  trackEvent(`${platform}_click`, {
    event_category: "outbound",
    link_location: location,
  });
}

export function trackProjectClick(projectId: string, projectTitle: string, location: string) {
  trackEvent("project_github_click", {
    event_category: "projects",
    project_id: projectId,
    project_title: projectTitle,
    link_location: location,
  });
}

export function trackContactInteraction(method: "email_link" | "contact_form", location: string) {
  trackEvent("contact_click", {
    event_category: "contact",
    contact_method: method,
    link_location: location,
  });
}

export function trackResumeDownload(location: string) {
  trackEvent("resume_download", {
    event_category: "engagement",
    link_location: location,
  });
}
