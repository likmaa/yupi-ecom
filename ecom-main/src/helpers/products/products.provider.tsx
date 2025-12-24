import React, { useState, useEffect } from "react";
import { ProductsContext } from "./products.context";
import { apiService } from "../../services/api";

export const ProductsProvider = (props: any) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiService.getAllProducts();
      setProducts(response.data || response.products || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchProductById = async (id: string) => {
    try {
      const response = await apiService.getProduct(id);
      return response.data || response.product;
    } catch (err: any) {
      setError(err.message);
      throw err;
    }
  };

  const fetchSpecialProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiService.getSpecialProducts();
      setProducts(response.data || response.products || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchFilteredProducts = async (filters: any) => {
    setLoading(true);
    setError(null);
    try {
      const response = await apiService.getFilteredProducts(filters);
      setProducts(response.data || response.products || []);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <ProductsContext.Provider
      value={{
        products,
        loading,
        error,
        fetchProducts,
        fetchProductById,
        fetchSpecialProducts,
        fetchFilteredProducts,
      }}
    >
      {props.children}
    </ProductsContext.Provider>
  );
};