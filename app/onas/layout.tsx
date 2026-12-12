import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
    "O podjetju Kokovit in izdelku",
    "Spoznajte podjetje FIGRE, Gregor Fištravec s.p. in zgodbo razvoja blagovne znamke Kokovit.",
    "/onas"
);

export default function AboutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    return children;
}
