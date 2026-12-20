import { getCloudflareEnv } from "@/lib/cloudflare";
import { isAdminRequest } from "@/lib/admin-auth";

interface DiscountInput {
    id?: number;
    quantity: number;
    price: number;
    freeQuantity?: number;
    shipping?: number;
}

interface ProductInput {
    draftId: string;
    name: string;
    basePrice: number;
    inStock: boolean;
    image: string;
    discounts: DiscountInput[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

function isValidDiscount(value: unknown): value is DiscountInput {
    if (!isRecord(value)) return false;
    return (
        (value.id === undefined || (Number.isSafeInteger(value.id) && Number(value.id) > 0)) &&
        typeof value.quantity === "number" &&
        Number.isFinite(value.quantity) &&
        typeof value.price === "number" &&
        Number.isFinite(value.price) &&
        (value.freeQuantity === undefined ||
            (typeof value.freeQuantity === "number" && Number.isFinite(value.freeQuantity))) &&
        (value.shipping === undefined ||
            (typeof value.shipping === "number" && Number.isFinite(value.shipping)))
    );
}

function isValidProduct(value: unknown): value is ProductInput {
    if (!isRecord(value) || typeof value.draftId !== "string") return false;
    const existingId = /^[1-9]\d*$/.test(value.draftId);
    const temporaryId = /^new-\d+$/.test(value.draftId);
    return (
        (existingId
            ? Number.isSafeInteger(Number(value.draftId))
            : temporaryId) &&
        typeof value.name === "string" &&
        typeof value.basePrice === "number" &&
        Number.isFinite(value.basePrice) &&
        typeof value.inStock === "boolean" &&
        typeof value.image === "string" &&
        Array.isArray(value.discounts) &&
        value.discounts.every(isValidDiscount)
    );
}

function isProductArray(value: unknown): value is ProductInput[] {
    return Array.isArray(value) && value.every(isValidProduct);
}

export async function POST(request: Request) {
    try {
        if (!(await isAdminRequest(request))) {
            return Response.json({ error: "Unauthorized." }, { status: 401 });
        }
    } catch (error) {
        console.error("Could not verify admin session:", error);
        return Response.json(
            { error: "Admin authentication is unavailable." },
            { status: 503 }
        );
    }

    let body: unknown;
    try {
        body = await request.json();
    } catch {
        return Response.json({ error: "Invalid request." }, { status: 400 });
    }

    if (!isRecord(body) || !isProductArray(body.products)) {
        return Response.json({ error: "Invalid product data." }, { status: 400 });
    }

    const products = body.products;
    const ids = products.map((product) => product.draftId);
    if (new Set(ids).size !== ids.length) {
        return Response.json({ error: "Duplicate product IDs." }, { status: 400 });
    }
    const discountIds = products.flatMap((product) =>
        product.discounts.flatMap((discount) =>
            discount.id === undefined ? [] : [discount.id]
        )
    );
    if (new Set(discountIds).size !== discountIds.length) {
        return Response.json({ error: "Duplicate discount IDs." }, { status: 400 });
    }

    try {
        const { kokovit: db } = await getCloudflareEnv();
        const productStatements = products.map((product) => {
            const existingId = /^[1-9]\d*$/.test(product.draftId)
                ? Number(product.draftId)
                : undefined;
            const values = [
                product.name,
                product.basePrice,
                product.inStock ? 1 : 0,
                product.image,
            ];

            return existingId === undefined
                ? db
                    .prepare(
                        "INSERT INTO products (name, price, in_stock, img) VALUES (?, ?, ?, ?) RETURNING id"
                    )
                    .bind(...values)
                : db
                    .prepare(
                        "INSERT INTO products (id, name, price, in_stock, img) VALUES (?, ?, ?, ?, ?) ON CONFLICT(id) DO UPDATE SET name = excluded.name, price = excluded.price, in_stock = excluded.in_stock, img = excluded.img RETURNING id"
                    )
                    .bind(existingId, ...values);
        });

        const productResults = productStatements.length > 0
            ? await db.batch(productStatements)
            : [];
        const productIdByDraft = new Map<string, number>();
        products.forEach((product, index) => {
            const row = productResults[index]?.results?.[0] as { id?: number } | undefined;
            if (!row || typeof row.id !== "number") {
                throw new Error("D1 did not return a product ID.");
            }
            productIdByDraft.set(product.draftId, row.id);
        });

        const discountStatements = [
            db.prepare("DELETE FROM discounts"),
            ...products.flatMap((product) => {
                const productId = productIdByDraft.get(product.draftId);
                if (productId === undefined) {
                    throw new Error("Could not map a saved product ID.");
                }
                return product.discounts.map((discount) =>
                    db
                        .prepare(
                            "INSERT INTO discounts (id, quantity, free_quantity, price, shipping, product_id) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(id) DO UPDATE SET quantity = excluded.quantity, free_quantity = excluded.free_quantity, price = excluded.price, shipping = excluded.shipping, product_id = excluded.product_id"
                        )
                        .bind(
                            discount.id ?? null,
                            discount.quantity,
                            discount.freeQuantity ?? null,
                            discount.price,
                            discount.shipping ?? null,
                            productId
                        )
                );
            }),
        ];

        const retainedIds = [...productIdByDraft.values()];
        const deleteProducts = retainedIds.length > 0
            ? db
                .prepare(`DELETE FROM products WHERE id NOT IN (${retainedIds.map(() => "?").join(", ")})`)
                .bind(...retainedIds)
            : db.prepare("DELETE FROM products");
        discountStatements.push(deleteProducts);
        await db.batch(discountStatements);

        return Response.json({ success: true });
    } catch (error) {
        console.error("Could not save product catalog to D1:", error);
        return Response.json(
            { error: "Could not save product catalog." },
            { status: 500 }
        );
    }
}
