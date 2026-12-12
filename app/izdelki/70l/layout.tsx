import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
    "Kokovit substrat 70 l",
    "Kokovit substrat v 70-litrskem pakiranju. Oglejte si ceno in naročite v uradni spletni trgovini.",
    "/izdelki/70l"
);

export default function Product70Layout({ children }: Readonly<{ children: React.ReactNode }>) {
    return children;
}
