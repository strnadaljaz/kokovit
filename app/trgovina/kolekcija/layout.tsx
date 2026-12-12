import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
    "Kolekcija Kokovit v spletni trgovini",
    "Oglejte si ponudbo izdelkov iz kolekcije Kokovit.",
    "/trgovina/kolekcija"
);

export default function StoreCollectionLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return children;
}
