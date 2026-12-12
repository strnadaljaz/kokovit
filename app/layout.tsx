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
    title: "Kokovit",
    description: "Visokokvaliteten naravni substrat iz mešanice kokosovih vlaken, šote in drugih organskih snovi, za visoke grede, vrtove, rastlinjake, okrasne grede, ločnice itd.",
    keywords: "Kokovit, naravni substrat, kokovit, kokosova vlakna, kokos, vlakna, visoke grede, grede, vrt, rastlinjaki, rastlinjak, vrtičkanje, substrat za vrt, organski substrat, substrat za rastlinjake, substrat za visoke grede, ekološki substrat, prodaja substrata Slovenija, kokos substrat, gregor fistravec"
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
