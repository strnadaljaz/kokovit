"use client";

import { createContext, useCallback, ReactNode, useContext, useEffect, useState } from "react";
import type { Product } from "@/lib/products";
export type { Product } from "@/lib/products";

export interface ProductsContextValue {
    products: Product[];
    loading: boolean;
    error: string | null;
    refresh: () => Promise<void>;

    addProduct: (product: Product) => void;
    removeProduct: (id: number) => void;
    changeProduct: (product: Product) => void;
}

const ProductsContext = createContext<ProductsContextValue | null>(null);

export function ProductsProvider({ children }: { children: ReactNode }) {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const refresh = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await fetch("/api/products");
            if (!response.ok) {
                throw new Error("Could not load products.");
            }
            setProducts(await response.json() as Product[]);
        } catch (loadError) {
            setError(loadError instanceof Error ? loadError.message : "Could not load products.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const loadProducts = async () => {
            await refresh();
        };

        void loadProducts();
    }, [refresh]);

    const addProduct = (product: Product) => {
        setProducts(prev => [...prev, product]);
    };

    const removeProduct = (id: number) => {
        setProducts(prev => prev.filter(p => p.id !== id));
    };

    const changeProduct = (product: Product) => {
        setProducts(prev =>
            prev.map(i => (i.id === product.id ? product : i))
        );
    };

    return (
        <ProductsContext.Provider
            value={{
                products,
                loading,
                error,
                refresh,
                addProduct,
                removeProduct,
                changeProduct,
            }}
        >
            {children}
        </ProductsContext.Provider>
    );
}

// Small quality-of-life hook so consumers don't need the null-check everywhere
export function useProducts() {
    const ctx = useContext(ProductsContext);
    if (!ctx) {
        throw new Error("useProducts must be used inside <ProductsProvider>");
    }
    return ctx;
}
