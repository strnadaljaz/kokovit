import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
    "Prodajna mesta in partnerji Kokovit",
    "Poiščite prodajna mesta in poslovne partnerje, pri katerih je na voljo Kokovit substrat.",
    "/partnerji"
);

export default function PartnersLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return children;
}
