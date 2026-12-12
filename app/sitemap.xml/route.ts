import { SITE_ORIGIN, sitePages } from "@/lib/site-resources";

export function GET() {
    const urls = sitePages
        .filter(({ path }) => path !== "/trgovina/substrat")
        .map(({ path }) => `  <url><loc>${SITE_ORIGIN}${path === "/" ? "" : path}</loc></url>`)
        .join("\n");
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

    return new Response(sitemap, {
        headers: { "Content-Type": "application/xml; charset=utf-8" },
    });
}
