import type { Metadata } from "next";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import { SITE_ORIGIN } from "@/lib/site-resources";
import Footer from "../Components/Footer";
import Navbar from "../Components/Navbar";
import { formatPrice } from "@/lib/helper/formatPrice";

export const metadata: Metadata = {
    title: "Spletna trgovina Kokovit – substrat in cene",
    description: "Uradna spletna trgovina Kokovit. Oglejte si razpoložljiva pakiranja Kokovit substrata, aktualne cene in naročite prek spleta.",
    alternates: { canonical: "/trgovina" },
    openGraph: {
        title: "Spletna trgovina Kokovit – substrat in cene",
        description: "Oglejte si pakiranja Kokovit substrata in naročite v uradni spletni trgovini.",
        url: `${SITE_ORIGIN}/trgovina`,
    },
    twitter: {
        title: "Spletna trgovina Kokovit – substrat in cene",
        description: "Oglejte si pakiranja Kokovit substrata in naročite prek spleta.",
    },
};

type StoreProduct = {
    id: number;
    name: string;
    inStock: boolean;
    basePrice: number;
    image: string;
};

const ProductCard = ({ product }: { product: StoreProduct }) => {
    const imageUrl = product.image.startsWith("http")
        ? product.image
        : `/${product.image.replace(/^\/+/, "")}`;
    return (
        <article className="group overflow-hidden rounded-[28px] border border-[#F5F5DC]/25 bg-[#F5F5DC]/95 shadow-[0_24px_60px_rgba(20,36,18,0.2)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(20,36,18,0.28)]">
            <div className="relative flex h-85 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(76,175,80,0.18),_rgba(245,245,220,0.9)_58%,_rgba(245,245,220,1)_100%)] p-6">
                <div className="absolute inset-0 bg-gradient-to-br from-[#4CAF50]/10 via-transparent to-[#6b4226]/10" />
                <Image
                    src={imageUrl}
                    alt={`${product.name} Kokovit substrat`}
                    width={600}
                    height={600}
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                    className="relative size-fit object-cover transition-transform duration-500 group-hover:scale-105"
                />
            </div>

            <div className="p-5 sm:p-6">
                <div className="mb-5 flex items-start justify-between gap-3">
                    <div>
                        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#6b4226]/80">
                            KOKOVIT
                        </p>
                        <h3 className="text-2xl font-black text-[#2d5016]">{product.name}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-gray-700">
                            Kokovit substrat za visoke grede, vrtove in rastlinjake.
                        </p>
                    </div>
                    <span className="whitespace-nowrap rounded-full bg-[#6b4226] px-3 py-2 text-base font-extrabold text-[#F5F5DC] shadow-sm">
                        {formatPrice(product.basePrice)}
                    </span>
                </div>
                <p className={`mb-4 text-sm font-semibold ${product.inStock ? "text-[#2d5016]" : "text-red-600"}`}>
                    {product.inStock ? "Na zalogi" : "Ni na zalogi"}
                </p>
                {product.inStock ? (
                    <a
                        href={`/trgovina/substrat?productId=${product.id}`}
                        className="inline-flex rounded-lg bg-[#2d5016] px-4 py-3 font-bold text-[#F5F5DC] transition hover:bg-[#4CAF50]"
                    >
                        Naroči
                    </a>
                ) : (
                    <button
                        type="button"
                        disabled
                        className="inline-flex cursor-not-allowed rounded-lg bg-gray-400 px-4 py-3 font-bold text-[#F5F5DC]"
                    >
                        Naroči
                    </button>
                )}
            </div>
        </article>
    );
};

export default async function Store() {
    let products: StoreProduct[] = [];
    let productsUnavailable = false;

    if (
        process.env.NEXT_PUBLIC_SUPABASE_URL &&
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
    ) {
        const supabase = await createClient();
        const { data: productData, error } = await supabase
            .from("products")
            .select("id, name, price, in_stock, img")
            .order("id", { ascending: true });

        if (error) {
            console.error("Could not load products for the public shop:", error.message);
            productsUnavailable = true;
        } else {
            products = (productData ?? []).map((product) => ({
                id: product.id,
                name: product.name,
                inStock: product.in_stock,
                basePrice: product.price,
                image: product.img,
            }));
        }
    } else {
        productsUnavailable = true;
    }

    const productListSchema = {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Kokovit substrat – spletna trgovina",
        url: `${SITE_ORIGIN}/trgovina`,
        itemListElement: products.map((product, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
                "@type": "Product",
                "@id": `${SITE_ORIGIN}/trgovina#product-${product.id}`,
                name: product.name,
                description: "Kokovit substrat za visoke grede, vrtove in rastlinjake.",
                image: product.image.startsWith("http")
                    ? product.image
                    : `${SITE_ORIGIN}/${product.image.replace(/^\/+/, "")}`,
                brand: { "@id": `${SITE_ORIGIN}/#organization` },
                url: `${SITE_ORIGIN}/trgovina/substrat?productId=${product.id}`,
                offers: {
                    "@type": "Offer",
                    price: product.basePrice,
                    priceCurrency: "EUR",
                    availability: product.inStock
                        ? "https://schema.org/InStock"
                        : "https://schema.org/OutOfStock",
                    url: `${SITE_ORIGIN}/trgovina/substrat?productId=${product.id}`,
                },
            },
        })),
    };

    return (
        <div>
            <Navbar />
            {products.length > 0 && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(productListSchema).replace(/</g, "\\u003c"),
                    }}
                />
            )}
            <main className="min-h-screen bg-gradient-to-b from-[#4CAF50] to-[#6b4226] text-[#F5F5DC]">
                <div className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-16">
                    <header className="mb-10 overflow-hidden rounded-[30px] border border-[#F5F5DC]/20 bg-[#F5F5DC]/10 p-6 shadow-[0_20px_60px_rgba(20,36,18,0.16)] backdrop-blur-sm md:p-8">
                        <p className="mb-3 text-xs font-bold uppercase tracking-[0.35em] text-[#F5F5DC]/80">
                            KOKOVIT
                        </p>
                        <h1 className="text-4xl font-black tracking-tight text-[#F5F5DC] md:text-5xl">
                            Uradna spletna trgovina Kokovit
                        </h1>
                    </header>

                    <section className="mb-16">
                        <div className="mb-7 flex items-center gap-4">
                            <div className="h-px flex-1 bg-[#F5F5DC]/25" />
                            <h2 className="text-2xl font-black text-[#F5F5DC] md:text-3xl">
                                Kokovit substrat
                            </h2>
                            <div className="h-px flex-1 bg-[#F5F5DC]/25" />
                        </div>

                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
                            {productsUnavailable && (
                                <p role="status" className="rounded-2xl bg-[#F5F5DC] p-6 text-center font-semibold text-[#2d5016]">
                                    Trenutno ni mogoče naložiti ponudbe. Poskusite znova pozneje.
                                </p>
                            )}
                            {!productsUnavailable && products.length === 0 && (
                                <p className="rounded-2xl bg-[#F5F5DC] p-6 text-center font-semibold text-[#2d5016]">
                                    Trenutno ni objavljenih izdelkov.
                                </p>
                            )}
                            {products.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </section>

                    {/* <section> */}
                    {/*     <div className="mb-7 flex items-center gap-4"> */}
                    {/*         <div className="h-px flex-1 bg-[#F5F5DC]/25" /> */}
                    {/*         <h2 className="text-2xl font-black text-[#F5F5DC] md:text-3xl"> */}
                    {/*             Kolekcija oblačil */}
                    {/*         </h2> */}
                    {/*         <div className="h-px flex-1 bg-[#F5F5DC]/25" /> */}
                    {/*     </div> */}
                    {/**/}
                    {/*     <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4"> */}
                    {/*         {collection.map((product, index) => ( */}
                    {/*             <ProductCard key={`${product.name}-${index}`} product={product} product_id={product.name} /> */}
                    {/*         ))} */}
                    {/*     </div> */}
                    {/* </section> */}
                </div>
            </main>
            <Footer />
        </div>
    );
}
