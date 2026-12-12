import { SITE_ORIGIN } from "@/lib/site-resources";

export function GET() {
    return Response.json({
        specVersion: "1.0",
        host: {
            displayName: "Kokovit",
            identifier: "did:web:www.kokovit.si",
        },
        entries: [
            {
                identifier: "urn:air:www.kokovit.si:server:site-discovery",
                displayName: "Kokovit site discovery MCP server",
                type: "application/mcp-server-card+json",
                url: `${SITE_ORIGIN}/.well-known/mcp/server-card.json`,
                representativeQueries: [
                    "Find Kokovit product pages and pack sizes",
                    "How can I use Kokovit substrate?",
                    "Where can I buy Kokovit?",
                ],
            },
            {
                identifier: "urn:air:www.kokovit.si:api:site-discovery",
                displayName: "Kokovit site discovery API description",
                type: "application/vnd.oai.openapi+json",
                url: `${SITE_ORIGIN}/api/openapi.json`,
                representativeQueries: [
                    "Discover Kokovit public pages programmatically",
                    "Find the Kokovit MCP endpoint documentation",
                ],
            },
        ],
    }, {
        headers: { "Access-Control-Allow-Origin": "*" },
    });
}
