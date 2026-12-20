export interface Discount {
    id: number;
    quantity: number;
    price: number;
    productId: number;
    freeQuantity?: number;
    shipping?: number;
}

export interface Product {
    id: number;
    name: string;
    inStock: boolean;
    basePrice: number;
    image: string;
    discounts: Discount[];
}

interface ProductRow {
    id: number;
    name: string;
    price: number;
    in_stock: number;
    img: string;
}

interface DiscountRow {
    id: number;
    quantity: number;
    free_quantity: number | null;
    price: number;
    shipping: number | null;
    product_id: number;
}

export async function getProducts(db: D1Database): Promise<Product[]> {
    const { results: productRows } = await db
        .prepare("SELECT id, name, price, in_stock, img FROM products ORDER BY id ASC")
        .all<ProductRow>();
    const { results: discountRows } = await db
        .prepare(
            "SELECT id, quantity, free_quantity, price, shipping, product_id FROM discounts ORDER BY product_id ASC, id ASC"
        )
        .all<DiscountRow>();

    const discountsByProduct = new Map<number, Discount[]>();
    for (const discount of discountRows) {
        const discounts = discountsByProduct.get(discount.product_id) ?? [];
        discounts.push({
            id: discount.id,
            quantity: discount.quantity,
            price: discount.price,
            productId: discount.product_id,
            freeQuantity: discount.free_quantity ?? undefined,
            shipping: discount.shipping ?? undefined,
        });
        discountsByProduct.set(discount.product_id, discounts);
    }

    return productRows.map((product) => ({
        id: product.id,
        name: product.name,
        inStock: product.in_stock === 1,
        basePrice: product.price,
        image: product.img,
        discounts: discountsByProduct.get(product.id) ?? [],
    }));
}
