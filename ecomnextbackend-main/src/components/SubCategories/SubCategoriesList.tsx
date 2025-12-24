"use client";
import { useState, useEffect } from "react";
import InputField from "../SharedComponents/InputField";
import Button from "../SharedComponents/Button";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import Box from "../SharedComponents/Box";
import { useAuth } from "@/context/AuthContext";

export default function SubCategoryList() {
  const router = useRouter();
  const { user } = useAuth();
  const token = user.token;

  const [subcategories, setSubcategories] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Edit form state
  const [editSubCategory, setEditSubCategory] = useState<any | null>(null);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch subcategories
  const fetchSubCategories = () => {
    setLoading(true);
    fetch("http://localhost:4000/api/v1/subcategories", {
      headers: { Authorization: token }
    })
      .then(res => res.json())
      .then(data => setSubcategories(data.getAllSubCategories || []))
      .catch(() => toast.error("Failed to fetch subcategories"))
      .finally(() => setLoading(false));
  };

  // Fetch categories for dropdown
  const fetchCategories = () => {
    fetch("http://localhost:4000/api/v1/categories", {
      headers: { Authorization: token }
    })
      .then(res => res.json())
      .then(data => setCategories(data.getAllCategories || []))
      .catch(() => toast.error("Failed to fetch categories"));
  };

  useEffect(() => {
    fetchSubCategories();
    fetchCategories();
  }, []);

  // Handle Edit: show form and populate fields
  const handleEdit = (subcat: any) => {
    setEditSubCategory(subcat);
    setName(subcat.name || "");
    setCategory(subcat.category || "");
  };

  // Handle Delete
  const handleDelete = (subcat: any) => {
    if (!window.confirm("Are you sure you want to delete this subcategory?")) return;
    fetch(`http://localhost:4000/api/v1/subcategories/${subcat._id}`, {
      method: "DELETE",
      headers: { Authorization: token }
    })
      .then(res => {
        if (!res.ok) throw new Error("Delete failed");
        toast.success("Subcategory deleted!");
        fetchSubCategories();
      })
      .catch(() => toast.error("Failed to delete subcategory"));
  };

  // Handle Update (Edit Submit)
  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const payload: any = { name, category };

    fetch(`http://localhost:4000/api/v1/subcategories/${editSubCategory._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify(payload),
    })
      .then((response) => {
        if (!response.ok) {
          return response.text().then((errorText) => {
            throw new Error(errorText || "Request failed");
          });
        }
        return response.json();
      })
      .then(() => {
        toast.success("Subcategory updated successfully!");
        setEditSubCategory(null);
        setName("");
        setCategory("");
        fetchSubCategories();
      })
      .catch((err) => {
        toast.error(err.message || "An error occurred");
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  // Cancel Edit
  const handleCancelEdit = () => {
    setEditSubCategory(null);
    setName("");
    setCategory("");
  };

  return (
    <>
      <Box>
        <div className="container mx-auto p-6 max-w-4xl">
          <h2 className="text-xl font-bold mb-4">Subcategories</h2>
          {loading ? (
            <div>Loading...</div>
          ) : (
            <table className="min-w-full bg-white border border-gray-200">
              <thead>
                <tr>
                  <th className="py-2 px-4 border-b">Name</th>
                  <th className="py-2 px-4 border-b">Slug</th>
                  <th className="py-2 px-4 border-b">Category</th>
                  <th className="py-2 px-4 border-b">Actions</th>
                </tr>
              </thead>
              <tbody>
                {subcategories.map((subcat) => (
                  <tr key={subcat._id}>
                    <td className="py-2 px-4 border-b">{subcat.name}</td>
                    <td className="py-2 px-4 border-b">{subcat.slug}</td>
                    <td className="py-2 px-4 border-b">
                      {categories.find((cat: any) => cat._id === subcat.category)?.name || subcat.category}
                    </td>
                    <td className="py-2 px-4 border-b flex gap-2">
                      <Button text="Edit" className="w-fit px-3 bg-yellow-500 text-white rounded-md border border-customBlue" btnType="button" onClick={() => handleEdit(subcat)} />
                      <Button text="Delete" className="w-fit px-3 bg-red-600 text-white rounded-md border border-customBlue" btnType="button" onClick={() => handleDelete(subcat)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </Box>

      {/* Edit Form */}
      {editSubCategory && (
        <Box>
          <div className="container mx-auto p-6 max-w-lg">
            <h2 className="text-xl font-bold mb-4">Edit Subcategory</h2>
            <form onSubmit={handleUpdate} className="space-y-6">
              <InputField
                label="Subcategory Name"
                id="name"
                name="name"
                value={name}
                onChange={e => setName(e.target.value)}
                className=" border border-customBorder"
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
              <div className="flex gap-2">
                <Button
                  text={isSubmitting ? "Updating..." : "Update Subcategory"}
                  btnType="submit"
                  className="w-fit px-3 bg-customBlue text-white rounded-md border border-customBlue"
                  disabled={isSubmitting}
                />
                <Button
                  text="Cancel"
                  btnType="button"
                  className="w-fit px-3 bg-gray-400 text-white rounded-md border border-gray-400"
                  onClick={handleCancelEdit}
                />
              </div>
            </form>
          </div>
        </Box>
      )}
    </>
  );
}