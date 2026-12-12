import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
    "Kokovit substrat Big Bag",
    "Kokovit substrat v Big Bag izvedbi za večje površine. Oglejte si aktualno ponudbo v uradni spletni trgovini.",
    "/izdelki/bigbag"
);

export default function BigBagLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return children;
}
