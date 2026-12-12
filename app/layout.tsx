import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { CartProvider } from "@/Context/CartContext";
import { ProductsProvider } from "@/Context/ProductsContext";
import AgentTools from "./Components/AgentTools";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    metadataBase: new URL("https://www.kokovit.si"),
    title: {
        default: "Kokovit – naravni substrat in spletna trgovina",
        template: "%s | Kokovit",
    },
    description: "Kokovit je naravni substrat za visoke grede, vrtove in rastlinjake. Oglejte si pakiranja in aktualne cene v uradni spletni trgovini.",
    keywords: "Kokovit, naravni substrat, kokovit, kokosova vlakna, kokos, vlakna, visoke grede, grede, vrt, rastlinjaki, rastlinjak, vrtičkanje, substrat za vrt, organski substrat, substrat za rastlinjake, substrat za visoke grede, ekološki substrat, prodaja substrata Slovenija, kokos substrat, gregor fistravec",
    openGraph: {
        type: "website",
        locale: "sl_SI",
        siteName: "Kokovit",
        title: "Kokovit – naravni substrat in spletna trgovina",
        description: "Oglejte si ponudbo Kokovit substrata in aktualne cene v uradni spletni trgovini.",
        images: ["/logotip.webp"],
    },
    twitter: {
        card: "summary_large_image",
        title: "Kokovit – naravni substrat in spletna trgovina",
        description: "Oglejte si ponudbo Kokovit substrata in aktualne cene v uradni spletni trgovini.",
        images: ["/logotip.webp"],
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="sl">
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}
            >
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@graph": [
                                {
                                    "@type": "Organization",
                                    "@id": "https://www.kokovit.si/#organization",
                                    name: "Kokovit",
                                    legalName: "FIGRE, Gregor Fištravec s.p.",
                                    url: "https://www.kokovit.si/",
                                    logo: "https://www.kokovit.si/logotip.webp",
                                    email: "kokovit.info@gmail.com",
                                    telephone: "+38630333167",
                                    address: {
                                        "@type": "PostalAddress",
                                        streetAddress: "Velika Nedelja 19c",
                                        postalCode: "2274",
                                        addressLocality: "Velika Nedelja",
                                        addressCountry: "SI",
                                    },
                                    sameAs: [
                                        "https://www.facebook.com/kokovitsubstrat",
                                        "https://instagram.com/kokovit.info/",
                                    ],
                                },
                                {
                                    "@type": "WebSite",
                                    "@id": "https://www.kokovit.si/#website",
                                    url: "https://www.kokovit.si/",
                                    name: "Kokovit",
                                    inLanguage: "sl",
                                    publisher: {
                                        "@id": "https://www.kokovit.si/#organization",
                                    },
                                },
                            ],
                        }).replace(/</g, "\\u003c"),
                    }}
                />
                <ProductsProvider>
                    <CartProvider>
                        {children}
                    </CartProvider>
                </ProductsProvider>
                <AgentTools />
                <Analytics />
                <SpeedInsights />
            </body>
        </html>
    );
}
