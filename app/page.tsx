import type { Metadata } from "next";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Footer from "./Components/Footer";
import Reviews from "./Components/Reviews";
import Slider from "./Components/Slider"
import Usage from "./Components/Usage";
import Media from "./Components/Media";

export const metadata: Metadata = {
    title: "Kokovit – naravni substrat za vrt in visoke grede",
    description: "Spoznajte Kokovit substrat za visoke grede, vrtove in rastlinjake. Izberite pakiranje in naročite v uradni spletni trgovini Kokovit.",
    alternates: { canonical: "/" },
    openGraph: {
        title: "Kokovit – naravni substrat za vrt in visoke grede",
        description: "Spoznajte Kokovit substrat in obiščite uradno spletno trgovino.",
        url: "https://www.kokovit.si/",
    },
};

export default function Home() {
    return (
        <div >
            <Navbar />
            <div className="bg-gradient-to-b from-[#4CAF50] to-[#6b4226] min-h-screen">
                <Slider />
                <Hero />
                <Media />
                <Usage />
                <About />
                {/* <Collection /> */}
                <Reviews />
            </div>
            <Footer />
        </div>
    );
}
