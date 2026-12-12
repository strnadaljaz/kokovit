import { SITE_ORIGIN } from "@/lib/site-resources";

export function GET() {
    return Response.json({
        openapi: "3.1.0",
        info: {
            title: "Kokovit MCP API",
            version: "1.0.0",
            description: "Read-only MCP endpoint for discovering public Kokovit pages.",
        },
        servers: [{ url: SITE_ORIGIN }],
        paths: {
            "/mcp": {
                post: {
                    summary: "MCP JSON-RPC endpoint",
                    description: "Supports initialize, tools/list, and tools/call for list_public_pages.",
                    requestBody: {
                        required: true,
                        content: {
                            "application/json": {
                                schema: {
                                    type: "object",
                                    required: ["jsonrpc", "method"],
                                    properties: {
                                        jsonrpc: { const: "2.0" },
                                        id: { type: ["string", "number", "null"] },
                                        method: { type: "string" },
                                        params: { type: "object" },
                                    },
                                },
                            },
                        },
                    },
                    responses: {
                        "200": { description: "JSON-RPC response" },
                        "202": { description: "Notification accepted" },
                        "400": { description: "Invalid JSON-RPC request" },
                    },
                },
            },
        },
    });
}
