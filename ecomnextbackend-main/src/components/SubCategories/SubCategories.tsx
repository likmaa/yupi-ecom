"use client";
import { useState, useEffect } from "react";
import InputField from "../SharedComponents/InputField";
import Button from "../SharedComponents/Button";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import Box from "../SharedComponents/Box";
import { useAuth } from "@/context/AuthContext";

export default function SubCategory({ editCategory, onSuccess }: any) {
  const router = useRouter();
  const [name, setName] = useState(editCategory?.name || "");
  const [category, setCategory] = useState(editCategory?.category || "");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const { user } = useAuth();
  const token = user.token;

  useEffect(() => {
    if (editCategory) {
      setName(editCategory.name || "");
      setCategory(editCategory.category || "");
    }
  }, [editCategory]);

  // Fetch categories for dropdown
  useEffect(() => {
    fetch("http://localhost:4000/api/v1/categories", {
      headers: { Authorization: token }
    })
      .then(res => res.json())
      .then(data => setCategories(data.getAllCategories || []))
      .catch(() => toast.error("Failed to fetch categories"));
  }, [token]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const payload: any = { name, category };

      const url = editCategory
        ? `http://localhost:4000/api/v1/subcategories/${editCategory._id}`
        : "http://localhost:4000/api/v1/subcategories";
      const method = editCategory ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Request failed");
      }

      toast.success(`Subcategory ${editCategory ? "updated" : "created"} successfully!`);
      if (onSuccess) onSuccess();
      router.push("/subcategories");
    } catch (err: any) {
      toast.error(err.message || "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box>
      <div className="container mx-auto p-6 max-w-lg">
        <form onSubmit={handleSubmit} className="space-y-6">
          <InputField
            label="Subcategory Name"
            id="name"
            name="name"
            value={name}
            onChange={e => setName(e.target.value)}
            className="border border-customBorder"
            required
          />
          <div>
            <label className="block mb-2">Category</label>
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="border border-customBorder rounded px-2 py-1 w-full"
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat: any) => (
                <option key={cat._id} value={cat._id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex justify-end">
            <Button
              text={isSubmitting ? (editCategory ? "Updating..." : "Submitting...") : (editCategory ? "Update Subcategory" : "Add Subcategory")}
              btnType="submit"
              className="w-fit px-3 bg-customBlue text-white rounded-md border border-customBlue"
              disabled={isSubmitting}
            />
          </div>
        </form>
      </div>
    </Box>
  );
}