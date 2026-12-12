import Link from "next/link";

export default function ApiDocs() {
    return (
        <main className="mx-auto max-w-3xl px-6 py-12">
            <h1 className="text-3xl font-bold">Kokovit API</h1>
            <p className="mt-4">
                The read-only MCP endpoint exposes public page discovery. It supports
                initialization, listing tools, and calling <code>list_public_pages</code>.
            </p>
            <dl className="mt-6 space-y-3">
                <div><dt className="font-semibold">Endpoint</dt><dd><code>POST /mcp</code></dd></div>
                <div><dt className="font-semibold">OpenAPI</dt><dd><a className="underline" href="/api/openapi.json">/api/openapi.json</a></dd></div>
                <div><dt className="font-semibold">Health</dt><dd><a className="underline" href="/api/health">/api/health</a></dd></div>
                <div><dt className="font-semibold">MCP server card</dt><dd><a className="underline" href="/.well-known/mcp/server-card.json">/.well-known/mcp/server-card.json</a></dd></div>
            </dl>
            <p className="mt-8"><Link className="underline" href="/">Back to Kokovit</Link></p>
        </main>
    );
}
