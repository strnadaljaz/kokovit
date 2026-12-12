import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
    "Politika piškotkov Kokovit",
    "Informacije o piškotkih, ki se uporabljajo na spletni strani Kokovit.",
    "/politika-piskotkov"
);

export default function CookiesLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return children;
}
