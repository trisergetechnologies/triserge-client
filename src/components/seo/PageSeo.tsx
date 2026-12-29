import { useEffect } from "react";

type Props = {
  title: string;
  description: string;
  canonical: string;
  image: string;
  imageAlt: string;
  siteName: string;
  structuredData: object;
};

function upsert(selector: string, create: () => HTMLElement, attr: string, value: string) {
  const existing = document.head.querySelector<HTMLElement>(selector);
  const element = existing ?? create();
  const previous = element.getAttribute(attr);
  element.setAttribute(attr, value);
  if (!existing) document.head.appendChild(element);

  return () => {
    if (!existing) element.remove();
    else if (previous === null) element.removeAttribute(attr);
    else element.setAttribute(attr, previous);
  };
}

function meta(key: "name" | "property", name: string, content: string) {
  return upsert(
    `meta[${key}="${name}"]`,
    () => {
      const element = document.createElement("meta");
      element.setAttribute(key, name);
      return element;
    },
    "content",
    content,
  );
}

export default function PageSeo({
  title,
  description,
  canonical,
  image,
  imageAlt,
  siteName,
  structuredData,
}: Props) {
  const jsonLd = JSON.stringify(structuredData);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    const restore = [
      meta("name", "description", description),
      meta("name", "robots", "index, follow"),
      upsert(
        'link[rel="canonical"]',
        () => {
          const element = document.createElement("link");
          element.rel = "canonical";
          return element;
        },
        "href",
        canonical,
      ),
      meta("property", "og:type", "website"),
      meta("property", "og:site_name", siteName),
      meta("property", "og:title", title),
      meta("property", "og:description", description),
      meta("property", "og:url", canonical),
      meta("property", "og:image", image),
      meta("property", "og:image:alt", imageAlt),
      meta("name", "twitter:card", "summary_large_image"),
      meta("name", "twitter:title", title),
      meta("name", "twitter:description", description),
      meta("name", "twitter:image", image),
      meta("name", "twitter:image:alt", imageAlt),
    ];

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = jsonLd;
    document.head.appendChild(script);

    return () => {
      document.title = previousTitle;
      restore.forEach((fn) => fn());
      script.remove();
    };
  }, [title, description, canonical, image, imageAlt, siteName, jsonLd]);

  return null;
}
