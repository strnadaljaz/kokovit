import { SITE_ORIGIN } from "@/lib/site-resources";

export function GET() {
    return Response.json({
        serverInfo: { name: "Kokovit site discovery", version: "1.0.0" },
        transport: { type: "streamable-http", endpoint: `${SITE_ORIGIN}/mcp` },
        capabilities: {
            tools: { list_public_pages: true },
            resources: false,
            prompts: false,
        },
    });
}
