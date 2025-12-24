"use client";
import React, { useEffect, useState } from "react";
import Button from "../SharedComponents/Button";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import ProductDetails from "./ProductDetails";

export default function ProductList() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const router = useRouter();
  const { user } = useAuth();
  const token = user.token;

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4000/api/v1/products", {
        headers: {
          Authorization: token,
        },
      });
      const data = await res.json();
      setProducts(data.getAllProducts ?? []);
    } catch (err) {
      toast.error("Failed to fetch products");
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleEdit = (product: any) => {
    router.push(`/addproduct/${product._id}`);
  };

  const handleView = (product: any) => {
    setSelectedProduct(product);
  };

  const handleDelete = async (product: any) => {
    if (!window.confirm(`Are you sure you want to delete "${product.title}"?`)) return;
    try {
      const res = await fetch(`http://localhost:4000/api/v1/products/${product._id}`, {
        method: "DELETE",
        headers: {
          Authorization: token,
        },
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Delete failed");
      }
      toast.success(data.message || "Product deleted successfully!");
      fetchProducts();
    } catch (err: any) {
      toast.error(err.message || "Failed to delete product");
      console.error("Error deleting product:", err);
    }
  };

  const addProduct = () => {
    router.push("/addproduct");
  };

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl w-[50%] font-bold mb-4">Product List</h2>
        <Button
          text="Add Product"
          btnType="button"
          className="w-fit px-3 bg-green-500 text-white rounded-md border justify-end my-3 border-customBlue"
          onClick={() => addProduct()}
        />
      </div>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <table className="min-w-full bg-white border border-gray-200 text-sm">
          <thead>
            <tr>
              <th className="py-2 px-4 border-b">Images</th>
              <th className="py-2 px-4 border-b">Title</th>
              <th className="py-2 px-4 border-b">Description</th>
              <th className="py-2 px-4 border-b">Brand</th>
              <th className="py-2 px-4 border-b">Category</th>
              <th className="py-2 px-4 border-b">Price</th>
              <th className="py-2 px-4 border-b">Discount</th>
              <th className="py-2 px-4 border-b">New</th>
              <th className="py-2 px-4 border-b">Sale</th>
              <th className="py-2 px-4 border-b">Variants</th>
              <th className="py-2 px-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id}>
                <td className="py-2 px-4 border-b">
                  {product.imgCover ? (
                    <div className="flex gap-1 items-center">
                      <img
                        src={product.imgCover}
                        alt="Cover"
                        className="w-12 h-12 object-cover rounded border border-blue-300"
                      />
                      {product.images && product.images.length > 1 && (
                        <span className="text-xs text-gray-500">+{product.images.length - 1}</span>
                      )}
                    </div>
                  ) : product.images && product.images.length > 0 ? (
                    <div className="flex gap-1">
                      {product.images.slice(0, 2).map((imageUrl: string, idx: number) => (
                        <img
                          key={idx}
                          src={imageUrl}
                          alt={`Product ${idx + 1}`}
                          className="w-12 h-12 object-cover rounded"
                        />
                      ))}
                      {product.images.length > 2 && (
                        <span className="text-xs text-gray-500">+{product.images.length - 2}</span>
                      )}
                    </div>
                  ) : (
                    <span className="text-gray-400">No Images</span>
                  )}
                </td>
                <td className="py-2 px-4 border-b">{product.title}</td>
                <td className="py-2 px-4 border-b">
                  {product.description.length > 50 
                    ? `${product.description.substring(0, 50)}...` 
                    : product.description}
                </td>
                <td className="py-2 px-4 border-b">{product.brand || "N/A"}</td>
                <td className="py-2 px-4 border-b">{product.category}</td>
                <td className="py-2 px-4 border-b">${product.price}</td>
                <td className="py-2 px-4 border-b">{product.discount ? `${product.discount}%` : "N/A"}</td>
                <td className="py-2 px-4 border-b">{product.new ? "Yes" : "No"}</td>
                <td className="py-2 px-4 border-b">{product.sale ? "Yes" : "No"}</td>
                <td className="py-2 px-4 border-b">
                  {product.variants && product.variants.length > 0 ? (
                    <div className="text-xs">
                      {product.variants.slice(0, 2).map((variant: any, idx: number) => (
                        <div key={idx}>
                          {variant.color} - {variant.size}
                        </div>
                      ))}
                      {product.variants.length > 2 && (
                        <span className="text-gray-500">+{product.variants.length - 2} more</span>
                      )}
                    </div>
                  ) : (
                    <span className="text-gray-400">No Variants</span>
                  )}
                </td>
                <td className="py-2 px-4 border-b flex gap-2">
                  <Button
                    text="View"
                    btnType="button"
                    className="w-fit px-3 bg-green-500 text-white rounded-md border border-customBlue"
                    onClick={() => handleView(product)}
                  />
                  <Button
                    text="Edit"
                    btnType="button"
                    className="w-fit px-3 bg-yellow-500 text-white rounded-md border border-customBlue"
                    onClick={() => handleEdit(product)}
                  />
                  <Button
                    text="Delete"
                    btnType="button"
                    className="w-fit px-3 bg-red-600 text-white rounded-md border border-customBlue"
                    onClick={() => handleDelete(product)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {selectedProduct && (
        <ProductDetails 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </div>
  );
}