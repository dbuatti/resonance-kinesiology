import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://kinesiology.danielebuatti.com";

interface PageMeta {
  title: string;
  description: string;
}

/** Per-route title and description. `null` means the page sets its own (see Guide.tsx). */
const pages: Record<string, PageMeta | null> = {
  // Keep in step with the static tags in index.html.
  "/": {
    title: "Daniele Buatti | FNH sessions in Toorak",
    description:
      "Daniele Buatti offers expert kinesiology in Toorak, Victoria. Specialising in nervous system regulation, emotional clarity, and somatic awareness. Book your 60-minute balance session today.",
  },
  "/book-session": {
    title: "Session options | Resonance Kinesiology, Toorak",
    description:
      "60-minute FNH Neuro-Health Assessments in Toorak with Daniele Buatti, plus a weekly free community session. See what each session involves and book a time.",
  },
  "/schedule": {
    title: "Book your session | Resonance Kinesiology, Toorak",
    description: "Pick a time for a 60-minute session with Daniele Buatti in Toorak.",
  },
  "/guide": null,
};

const notFound: PageMeta = {
  title: "Page not found | Resonance Kinesiology",
  description: "The page you are looking for doesn't exist.",
};

const setMeta = (attr: "name" | "property", key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

/**
 * Keeps title, description, canonical and robots in step with the current route.
 * The canonical always points at the custom domain, and the raw .vercel.app
 * host and unknown routes are kept out of search results.
 */
const RouteMeta = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const known = path in pages;
    const meta = known ? pages[path] : notFound;
    const url = SITE_URL + path;

    if (meta) {
      document.title = meta.title;
      setMeta("name", "description", meta.description);
      for (const prefix of ["og", "twitter"]) {
        setMeta("property", `${prefix}:title`, meta.title);
        setMeta("property", `${prefix}:description`, meta.description);
        setMeta("property", `${prefix}:url`, url);
      }
    }

    const noindex = !known || window.location.hostname.endsWith(".vercel.app");
    if (noindex) setMeta("name", "robots", "noindex, follow");
    else document.head.querySelector('meta[name="robots"]')?.remove();

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!known) {
      canonical?.remove();
      return;
    }
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [pathname]);

  return null;
};

export default RouteMeta;
