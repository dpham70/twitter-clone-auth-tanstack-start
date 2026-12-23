const SITE_NAME = "Twitter";

interface SeoOptions {
  title: string;
  description: string;
  type?: "website" | "profile" | "article";
  image?: { url: string; width: number; height: number; alt: string };
  card?: "summary" | "summary_large_image";
  creator?: string;
}

/** Builds title, description, Open Graph and Twitter card tags for a route. */
export function seo({
  title,
  description,
  type = "website",
  image,
  card = "summary",
  creator,
}: SeoOptions) {
  return [
    { title: `${title} | ${SITE_NAME}` },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { name: "twitter:card", content: card },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    ...(creator ? [{ name: "twitter:creator", content: creator }] : []),
    ...(image
      ? [
          { property: "og:image", content: image.url },
          { property: "og:image:width", content: String(image.width) },
          { property: "og:image:height", content: String(image.height) },
          { property: "og:image:alt", content: image.alt },
          { name: "twitter:image", content: image.url },
        ]
      : []),
  ];
}
