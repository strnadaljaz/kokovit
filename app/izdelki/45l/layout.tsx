import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
    "Kokovit substrat 45 l",
    "Kokovit substrat v 45-litrskem pakiranju. Oglejte si ceno in naročite v uradni spletni trgovini.",
    "/izdelki/45l"
);

export default function Product45Layout({ children }: Readonly<{ children: React.ReactNode }>) {
    return children;
}
