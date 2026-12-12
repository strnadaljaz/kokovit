import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
    "Politika zasebnosti Kokovit",
    "Informacije o obdelavi osebnih podatkov na spletni strani Kokovit.",
    "/politika-zasebnosti"
);

export default function PrivacyLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return children;
}
