import { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      // Opts out of OpenAI model training. ChatGPT search uses other bots and stays allowed.
      { userAgent: "GPTBot", disallow: "/" },
    ],
    sitemap: `${SITE}/sitemap.xml`,
  };
}
