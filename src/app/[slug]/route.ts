import { PAGES, findPage } from "@/content/growth-pages";
import { renderPage } from "@/lib/render-growth";

export const dynamic = "force-static";
export const dynamicParams = false;

export const generateStaticParams = () => PAGES.map((p) => ({ slug: p.en.slug }));

export async function GET(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  const page = findPage("en", (await params).slug);
  if (!page) return new Response("Not found", { status: 404 });
  return new Response(renderPage(page, "en"), { headers: { "Content-Type": "text/html; charset=utf-8" } });
}
