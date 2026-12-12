import { sitePages } from "@/lib/site-resources";

export function GET(request: Request) {
    const path = new URL(request.url).searchParams.get("path") ?? "/";
    const page = sitePages.find((candidate) => candidate.path === path);
    if (!page) {
        return new Response("Page not found.", { status: 404 });
    }

    const markdown = `${page.markdown}\n\n---\n\n[Visit Kokovit](https://www.kokovit.si${page.path === "/" ? "" : page.path})\n`;
    return new Response(markdown, {
        headers: {
            "Content-Type": "text/markdown; charset=utf-8",
            Vary: "Accept",
        },
    });
}
