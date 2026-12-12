import { SITE_ORIGIN } from "@/lib/site-resources";

export function GET() {
    return new Response(JSON.stringify({
        linkset: [{
            anchor: `${SITE_ORIGIN}/mcp`,
            "service-desc": [{ href: `${SITE_ORIGIN}/api/openapi.json` }],
            "service-doc": [{ href: `${SITE_ORIGIN}/docs/api` }],
            status: [{ href: `${SITE_ORIGIN}/api/health` }],
        }],
    }), {
        headers: { "Content-Type": "application/linkset+json; charset=utf-8" },
    });
}
