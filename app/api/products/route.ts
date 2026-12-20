import { getCloudflareEnv } from "@/lib/cloudflare";
import { getProducts } from "@/lib/products";

export async function GET() {
    try {
        const { kokovit } = await getCloudflareEnv();
        return Response.json(await getProducts(kokovit));
    } catch (error) {
        console.error("Could not load products from D1:", error);
        return Response.json(
            { error: "Could not load products." },
            { status: 500 }
        );
    }
}
