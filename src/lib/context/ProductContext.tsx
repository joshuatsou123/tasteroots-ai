'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { Product } from '@/types';
import { defaultProducts } from '@/data/products';

interface ProductContextValue {
  products: Product[];
  addProduct: (product: Product) => void;
  getProductById: (id: string) => Product | undefined;
}

const ProductContext = createContext<ProductContextValue | undefined>(undefined);

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(defaultProducts);

  // Merge vendor-added products from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem('tasteroots-vendor-products');
      if (raw) {
        const vendorProducts: Product[] = JSON.parse(raw);
        setProducts([...defaultProducts, ...vendorProducts]);
      }
    } catch {}
  }, []);

  const addProduct = useCallback((product: Product) => {
    setProducts((prev) => {
      const updated = [...prev, product];
      // Persist only vendor-added products
      const vendorOnly = updated.filter((p) => p.isVendorAdded);
      try {
        localStorage.setItem(
          'tasteroots-vendor-products',
          JSON.stringify(vendorOnly)
        );
      } catch {}
      return updated;
    });
  }, []);

  const getProductById = useCallback(
    (id: string) => products.find((p) => p.id === id),
    [products]
  );

  return (
    <ProductContext.Provider value={{ products, addProduct, getProductById }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts(): ProductContextValue {
  const ctx = useContext(ProductContext);
  if (!ctx)
    throw new Error('useProducts must be used inside <ProductProvider>');
  return ctx;
}
