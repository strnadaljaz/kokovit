import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
    "API in orodja za odkrivanje Kokovit",
    "Dokumentacija za javni read-only API in MCP orodja za odkrivanje javnih strani Kokovit.",
    "/docs/api"
);

export default function ApiDocsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return children;
}
