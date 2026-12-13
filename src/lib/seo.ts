import { useEffect } from "react";

/**
 * Per-route <head> for a client-rendered SPA.
 *
 * The site is a single HTML file, so without this every route inherits the
 * homepage title and — worse — the homepage canonical, which tells Google to
 * ignore every other page. Each page calls useSeo() once with its own values.
 */

export const SITE_URL = "https://www.mheax.com";
export const DEFAULT_IMAGE = `${SITE_URL}/images/work/immigration-case-path.jpg`;

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export interface SeoInput {
  title: string;
  description: string;
  /** Path only, e.g. "/work". Used for the canonical and og:url. */
  path: string;
  image?: string;
  noindex?: boolean;
}

export function useSeo({ title, description, path, image, noindex = false }: SeoInput) {
  useEffect(() => {
    const image_ = image ?? DEFAULT_IMAGE;
    const canonical = `${SITE_URL}${path}`;

    document.title = title;
    setMeta("name", "description", description);
    setMeta("name", "robots", noindex ? "noindex,follow" : "index,follow");
    setMeta("property", "og:type", "website");
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", canonical);
    setMeta("property", "og:image", image_);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", image_);

    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = canonical;
  }, [title, description, path, image, noindex]);
}
