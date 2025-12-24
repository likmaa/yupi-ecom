"use client";
import { useState, useEffect } from "react";
import Button from "../SharedComponents/Button";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import Box from "../SharedComponents/Box";
import { useAuth } from "@/context/AuthContext";
import InputField from "../SharedComponents/InputField";

export default function BrandList() {
    const router = useRouter();
    const { user } = useAuth();
    const token = user.token;

    const [brands, setBrands] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // Edit form state
    const [editBrand, setEditBrand] = useState<any | null>(null);
    const [name, setName] = useState("");
    const [image, setImage] = useState<File | string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Fetch brands
    const fetchBrands = () => {
        setLoading(true);
        fetch("http://localhost:4000/api/v1/brands", {
            headers: { Authorization: token }
        })
            .then(res => res.json())
            .then(data => setBrands(data.getAllBrands || []))
            .catch(() => toast.error("Failed to fetch brands"))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchBrands();
    }, []);

    // Handle Edit: show form and populate fields
    const handleEdit = (brand: any) => {
        setEditBrand(brand);
        setName(brand.name || "");
        setImage(brand.Image || null);
    };

    // Handle Delete
    const handleDelete = (brand: any) => {
        if (!window.confirm("Are you sure you want to delete this brand?")) return;
        fetch(`http://localhost:4000/api/v1/brands/${brand._id}`, {
            method: "DELETE",
            headers: { Authorization: token }
        })
            .then(res => {
                if (!res.ok) throw new Error("Delete failed");
                toast.success("Brand deleted!");
                fetchBrands();
            })
            .catch(() => toast.error("Failed to delete brand"));
    };

    // Handle image change (to base64)
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    // Handle Update (Edit Submit)
    const handleUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        const payload: any = { name };
        if (image) payload.Image = image;

        fetch(`http://localhost:4000/api/v1/brands/${editBrand._id}`, {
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
                toast.success("Brand updated successfully!");
                setEditBrand(null);
                setName("");
                setImage(null);
                fetchBrands();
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
        setEditBrand(null);
        setName("");
        setImage(null);
    };

    return (
        <>
            <Box>
                <div className="container mx-auto p-6 max-w-4xl">
                    <h2 className="text-xl font-bold mb-4">Brands</h2>
                    {loading ? (
                        <div>Loading...</div>
                    ) : (
                        <table className="min-w-full bg-white border border-gray-200">
                            <thead>
                                <tr>
                                    <th className="py-2 px-4 border-b">Image</th>
                                    <th className="py-2 px-4 border-b">Name</th>
                                    <th className="py-2 px-4 border-b">Slug</th>
                                    <th className="py-2 px-4 border-b">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {brands.map((brand) => (
                                    <tr key={brand._id}>
                                        <td className="py-2 px-4 border-b">
                                            {brand.Image ? (
                                                <img
                                                    src={brand.Image}
                                                    alt={brand.name}
                                                    className="w-16 h-16 object-cover rounded"
                                                />
                                            ) : (
                                                <span className="text-gray-400">No Image</span>
                                            )}
                                        </td>
                                        <td className="py-2 px-4 border-b">{brand.name}</td>
                                        <td className="py-2 px-4 border-b">{brand.slug}</td>
                                        <td className="py-2 px-4 border-b flex gap-2">
                                            <Button
                                                text="Edit"
                                                btnType="button"
                                                className="w-fit px-3 bg-yellow-500 text-white rounded-md border border-customBlue"
                                                onClick={() => handleEdit(brand)}
                                            />
                                            <Button
                                                text="Delete"
                                                btnType="button"
                                                className="w-fit px-3 bg-red-600 text-white rounded-md border border-customBlue"
                                                onClick={() => handleDelete(brand)}
                                            />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </Box>

            {/* Edit Form */}
            {editBrand && (
                <Box>
                    <div className="container mx-auto p-6 max-w-lg">
                        <h2 className="text-xl font-bold mb-4">Edit Brand</h2>
                        <form onSubmit={handleUpdate} className="space-y-6">
                            <InputField
                                label="Brand Name"
                                id="name"
                                name="name"
                                value={name}
                                onChange={e => setName(e.target.value)}
                                className=" border border-customBorder"
                                required
                            />
                            <div>
                                <label className="block mb-2">Brand Image</label>
                                <input type="file" accept="image/*" onChange={handleImageChange} className="mb-2" />
                                {image && typeof image === "string" && (
                                    <img src={image} alt="Preview" className="w-24 h-24 object-cover rounded mt-2" />
                                )}
                            </div>
                            <div className="flex gap-2">
                                <Button
                                    text={isSubmitting ? "Updating..." : "Update Brand"}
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