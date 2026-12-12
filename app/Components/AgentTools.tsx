"use client";

import { useEffect } from "react";
import { sitePages } from "@/lib/site-resources";

type BrowserTool = {
    name: string;
    description: string;
    inputSchema: { type: "object"; properties: Record<string, never> };
    execute: () => Promise<unknown>;
};

type ModelContext = {
    registerTool: (
        tool: BrowserTool,
        options?: { signal?: AbortSignal },
    ) => Promise<unknown>;
};

export default function AgentTools() {
    useEffect(() => {
        const modelContext =
            (document as Document & { modelContext?: ModelContext }).modelContext ??
            (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
        if (!modelContext) return;

        const controller = new AbortController();
        void modelContext.registerTool({
            name: "list_public_pages",
            description: "List public Kokovit pages with canonical URLs and summaries.",
            inputSchema: { type: "object", properties: {} },
            execute: async () => sitePages.map(({ path, title, description }) => ({
                url: new URL(path, "https://www.kokovit.si").href,
                title,
                description,
            })),
        }, { signal: controller.signal }).catch((error: unknown) => {
            console.error("Could not register the Kokovit WebMCP tool.", error);
        });

        return () => controller.abort();
    }, []);

    return null;
}
