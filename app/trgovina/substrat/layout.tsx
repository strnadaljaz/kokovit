import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
    "Pakiranja Kokovit substrata",
    "Izberite pakiranje Kokovit substrata, preverite ceno in naročite prek uradne spletne trgovine.",
    "/trgovina/substrat"
);

export default function SubstrateLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return children;
}
