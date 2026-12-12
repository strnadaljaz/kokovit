import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
    "Kolekcija Kokovit",
    "Oglejte si izdelke iz kolekcije Kokovit.",
    "/kolekcija"
);

export default function CollectionLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return children;
}
