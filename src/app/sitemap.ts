import { MetadataRoute } from "next";
import { PAGES } from "@/content/growth-pages";
import { SITE, pageUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pair = (en: string, es: string) => {
    const languages = { en: pageUrl("en", en), es: pageUrl("es", es) };
    return [
      { url: languages.en, alternates: { languages } },
      { url: languages.es, alternates: { languages } },
    ];
  };
  return [
    ...pair("", ""),
    ...PAGES.flatMap((p) => pair(p.en.slug, p.es.slug)),
    { url: `${SITE}/about` },
    { url: `${SITE}/services/legaltech` },
    { url: `${SITE}/services/diseno-web-costa-rica` },
  ];
}
