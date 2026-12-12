import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
    "Uporaba Kokovit substrata",
    "Navodila in nasveti za uporabo Kokovit substrata pri vrtnarjenju, visokih gredah in rastlinjakih.",
    "/uporaba"
);

export default function UsageLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return children;
}
