import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
    "Splošni pogoji poslovanja",
    "Preberite splošne pogoje poslovanja spletne strani in trgovine Kokovit.",
    "/splosni-pogoji"
);

export default function TermsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return children;
}
