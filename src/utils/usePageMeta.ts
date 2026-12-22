import { useEffect } from "react";

const SITE_URL = "https://claudiapopescu-portfolio.vercel.app";
const SITE_TITLE = "Claudia Popescu - Frontend Developer";

function getOrCreate<T extends HTMLElement>(selector: string, create: () => T) {
  const existing = document.head.querySelector<T>(selector);
  if (existing) return existing;
  const element = create();
  document.head.appendChild(element);
  return element;
}

function setMeta(name: string, content: string) {
  const meta = getOrCreate(`meta[name="${name}"]`, () => {
    const element = document.createElement("meta");
    element.name = name;
    return element;
  });
  meta.content = content;
}

interface PageMeta {
  /** Page name, shown before the site owner's name. Omit on the home page. */
  title?: string;
  description: string;
  /** Canonical path. Omit for pages that must not be indexed (404). */
  path?: string;
}

/** Keeps title, description and canonical URL in sync with the current route. */
export function usePageMeta({ title, description, path }: PageMeta) {
  useEffect(() => {
    document.title = title ? `${title} | Claudia Popescu` : SITE_TITLE;
    setMeta("description", description);

    if (path === undefined) {
      setMeta("robots", "noindex");
      document.head.querySelector('link[rel="canonical"]')?.remove();
      return;
    }

    document.head.querySelector('meta[name="robots"]')?.remove();
    const canonical = getOrCreate('link[rel="canonical"]', () => {
      const element = document.createElement("link");
      element.rel = "canonical";
      return element;
    });
    canonical.href = SITE_URL + path;
  }, [title, description, path]);
}
