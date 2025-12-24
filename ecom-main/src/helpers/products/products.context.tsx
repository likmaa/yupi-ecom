import { createContext } from "react";

interface ProductsContextProps {
  products: any[];
  loading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  fetchProductById: (id: string) => Promise<any>;
  fetchSpecialProducts: () => Promise<void>;
  fetchFilteredProducts: (filters: any) => Promise<void>;
}

export const ProductsContext = createContext({} as ProductsContextProps);