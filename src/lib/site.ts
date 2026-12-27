export const SITE = "https://codecraftt.com";
export const EMAIL = "hello@codecraftt.com";
export const WHATSAPP = "50683442522";
export type Lang = "en" | "es";
export const pageUrl = (lang: Lang, slug = "") =>
  `${SITE}/${[lang === "es" ? "es" : "", slug].filter(Boolean).join("/")}`;
