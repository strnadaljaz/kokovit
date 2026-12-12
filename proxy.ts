import { NextRequest, NextResponse } from "next/server";
import { sitePages } from "@/lib/site-resources";

export function proxy(request: NextRequest) {
    if (request.method !== "GET") {
        return NextResponse.next();
    }

    const accept = request.headers.get("accept") ?? "";
    if (!accept.toLowerCase().includes("text/markdown")) {
        return NextResponse.next();
    }

    const path = request.nextUrl.pathname.replace(/\/$/, "") || "/";
    if (!sitePages.some((page) => page.path === path)) {
        return NextResponse.next();
    }

    const markdownUrl = request.nextUrl.clone();
    markdownUrl.pathname = "/markdown";
    markdownUrl.searchParams.set("path", path);
    return NextResponse.rewrite(markdownUrl);
}

export const config = {
    matcher: ["/((?!_next|favicon.ico|robots.txt|sitemap.xml|\\.well-known|api|mcp).*)"],
};
