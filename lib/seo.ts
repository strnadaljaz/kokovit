import type { Metadata } from "next";
import { SITE_ORIGIN } from "@/lib/site-resources";

export function createPageMetadata(
    title: string,
    description: string,
    path: string
): Metadata {
    const url = `${SITE_ORIGIN}${path === "/" ? "" : path}`;

    return {
        title,
        description,
        alternates: { canonical: path },
        openGraph: {
            type: "website",
            locale: "sl_SI",
            siteName: "Kokovit",
            title,
            description,
            url,
            images: ["/logotip.webp"],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: ["/logotip.webp"],
        },
        robots: { index: true, follow: true },
    };
}
