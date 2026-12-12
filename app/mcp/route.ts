import { sitePages } from "@/lib/site-resources";

type JsonRpcRequest = {
    jsonrpc?: string;
    id?: string | number | null;
    method?: string;
    params?: {
        name?: string;
    };
};

function rpcError(id: JsonRpcRequest["id"], code: number, message: string) {
    return Response.json({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });
}

export async function POST(request: Request) {
    let payload: JsonRpcRequest;
    try {
        payload = await request.json() as JsonRpcRequest;
    } catch {
        return Response.json({ error: "Request body must be valid JSON." }, { status: 400 });
    }

    if (payload.jsonrpc !== "2.0" || typeof payload.method !== "string") {
        return rpcError(payload.id, -32600, "Invalid JSON-RPC request.");
    }

    if (payload.method.startsWith("notifications/")) {
        return new Response(null, { status: 202 });
    }

    if (payload.method === "initialize") {
        return Response.json({
            jsonrpc: "2.0",
            id: payload.id ?? null,
            result: {
                protocolVersion: "2025-03-26",
                capabilities: { tools: {} },
                serverInfo: { name: "Kokovit site discovery", version: "1.0.0" },
            },
        });
    }

    if (payload.method === "ping") {
        return Response.json({ jsonrpc: "2.0", id: payload.id ?? null, result: {} });
    }

    if (payload.method === "tools/list") {
        return Response.json({
            jsonrpc: "2.0",
            id: payload.id ?? null,
            result: {
                tools: [{
                    name: "list_public_pages",
                    description: "List public Kokovit pages with their canonical URLs and summaries.",
                    inputSchema: { type: "object", properties: {}, additionalProperties: false },
                }],
            },
        });
    }

    if (payload.method === "tools/call") {
        if (payload.params?.name !== "list_public_pages") {
            return Response.json({
                jsonrpc: "2.0",
                id: payload.id ?? null,
                result: {
                    isError: true,
                    content: [{ type: "text", text: "Unknown tool." }],
                },
            });
        }

        return Response.json({
            jsonrpc: "2.0",
            id: payload.id ?? null,
            result: {
                content: [{
                    type: "text",
                    text: JSON.stringify(sitePages.map(({ path, title, description }) => ({
                        url: new URL(path, "https://www.kokovit.si").href,
                        title,
                        description,
                    }))),
                }],
            },
        });
    }

    return rpcError(payload.id, -32601, "Method not found.");
}

export function GET() {
    return new Response("This MCP endpoint accepts JSON-RPC POST requests.", {
        status: 405,
        headers: { Allow: "POST" },
    });
}
