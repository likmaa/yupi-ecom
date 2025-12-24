"use client";
import React, { useState, useEffect } from "react";
import InputField from "../SharedComponents/InputField";
import Button from "../SharedComponents/Button";
import { toast } from "react-toastify";
import Box from "../SharedComponents/Box";
import { useAuth } from "@/context/AuthContext";

export default function BannerList() {
    const [banners, setBanners] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const token = user.token;

    // Edit form state
    const [editBanner, setEditBanner] = useState<any | null>(null);
    const [title1, setTitle1] = useState("");
    const [title2, setTitle2] = useState("");
    const [subTitle1, setSubTitle1] = useState("");
    const [btn, setBtn] = useState("");
    const [category, setCategory] = useState("");
    const [isActive, setIsActive] = useState(true);
    const [topBanner, setTopBanner] = useState(false);
    const [promotionalBanner, setPromotionalBanner] = useState(false);
    const [order, setOrder] = useState(0);
    const [image, setImage] = useState<File | string | null>(null);
    const [imageBase64, setImageBase64] = useState<string>("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const fetchBanners = async () => {
        setLoading(true);
        try {
            const res = await fetch("http://localhost:4000/api/v1/banner", {
                headers: { Authorization: token },
            });
            const data = await res.json();
            setBanners(data.banners || []);
        } catch {
            toast.error("Failed to fetch banners");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBanners();
        // eslint-disable-next-line
    }, []);

    // Edit
    const handleEdit = (banner: any) => {
        setEditBanner(banner);
        setTitle1(banner.title1);
        setTitle2(banner.title2);
        setSubTitle1(banner.subTitle1);
        setBtn(banner.btn);
        setCategory(banner.category);
        setIsActive(banner.isActive);
        setTopBanner(banner.topBanner);
        setPromotionalBanner(banner.promotionalBanner);
        setOrder(banner.order);
        setImage(null);
        setImageBase64("");
    };

    // Delete
    async function handleDelete(banner: any): Promise<void> {
        if (!window.confirm(`Are you sure you want to delete the banner "${banner.title1}"?`)) return;
        try {
            const response = await fetch(`http://localhost:4000/api/v1/banner/${banner._id}`, {
                method: "DELETE",
                headers: {
                    Authorization: token,
                },
            });
            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(errorText || "Failed to delete banner");
            }
            toast.success("Banner deleted successfully!");
            fetchBanners();
        } catch (err: any) {
            toast.error(err.message || "An error occurred while deleting the banner");
        }
    }

    // Image to base64 for edit
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImage(file);
            const reader = new FileReader();
            reader.onloadend = () => setImageBase64(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    // Update
    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const payload: any = {
                title1,
                title2,
                subTitle1,
                btn,
                category,
                isActive,
                topBanner,
                promotionalBanner,
                order,
            };
            if (imageBase64) payload.Image = imageBase64;

            const response = await fetch(`http://localhost:4000/api/v1/banner/${editBanner._id}`, {
                method: "PUT",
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

            toast.success("Banner updated successfully!");
            setEditBanner(null);
            setImage(null);
            setImageBase64("");
            setTitle1("");
            setTitle2("");
            setSubTitle1("");
            setBtn("");
            setCategory("");
            setIsActive(true);
            setTopBanner(false);
            setPromotionalBanner(false);
            setOrder(0);
            fetchBanners();
        } catch (err: any) {
            toast.error(err.message || "An error occurred");
        } finally {
            setIsSubmitting(false);
        }
    };

    // Cancel edit
    const handleCancelEdit = () => {
        setEditBanner(null);
        setImage(null);
        setImageBase64("");
        setTitle1("");
        setTitle2("");
        setSubTitle1("");
        setBtn("");
        setCategory("");
        setIsActive(true);
        setTopBanner(false);
        setPromotionalBanner(false);
        setOrder(0);
    };

    return (
        <Box>
            <div className="container mx-auto p-6 max-w-6xl">
                <h2 className="text-xl font-bold mb-4">Banners</h2>
                {loading ? (
                    <div>Loading...</div>
                ) : (
                    <table className="min-w-full bg-white border border-gray-200 text-sm">
                        <thead>
                            <tr>
                                <th className="py-2 px-4 border-b">Image</th>
                                <th className="py-2 px-4 border-b">Title 1</th>
                                <th className="py-2 px-4 border-b">Title 2</th>
                                <th className="py-2 px-4 border-b">Sub Title 1</th>
                                <th className="py-2 px-4 border-b">Button</th>
                                <th className="py-2 px-4 border-b">Category</th>
                                <th className="py-2 px-4 border-b">Active</th>
                                <th className="py-2 px-4 border-b">Top</th>
                                <th className="py-2 px-4 border-b">Promo</th>
                                <th className="py-2 px-4 border-b">Order</th>
                                <th className="py-2 px-4 border-b">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {banners.map((banner) => (
                                <tr key={banner._id}>
                                    <td className="py-2 px-4 border-b">
                                        {banner.Image ? (
                                            <img
                                                src={banner.Image}
                                                alt={banner.title1}
                                                className="w-20 h-20 object-cover rounded"
                                            />
                                        ) : (
                                            <span className="text-gray-400">No Image</span>
                                        )}
                                    </td>
                                    <td className="py-2 px-4 border-b">{banner.title1}</td>
                                    <td className="py-2 px-4 border-b">{banner.title2}</td>
                                    <td className="py-2 px-4 border-b">{banner.subTitle1}</td>
                                    <td className="py-2 px-4 border-b">{banner.btn}</td>
                                    <td className="py-2 px-4 border-b">{banner.category}</td>
                                    <td className="py-2 px-4 border-b">{banner.isActive ? "Yes" : "No"}</td>
                                    <td className="py-2 px-4 border-b">{banner.topBanner ? "Yes" : "No"}</td>
                                    <td className="py-2 px-4 border-b">{banner.promotionalBanner ? "Yes" : "No"}</td>
                                    <td className="py-2 px-4 border-b">{banner.order}</td>
                                    <td className="py-2 px-4 border-b flex gap-2">
                                        <Button
                                            text="Edit"
                                            btnType="button"
                                            className="w-fit px-2 bg-yellow-500 text-white rounded-md border border-customBlue"
                                            onClick={() => handleEdit(banner)}
                                        />
                                        <Button
                                            text="Delete"
                                            btnType="button"
                                            className="w-fit px-2 bg-red-600 text-white rounded-md border border-customBlue"
                                            onClick={() => handleDelete(banner)}
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}

                {/* Edit Form */}
                {editBanner && (
                    <div className="mt-10">
                        <h2 className="text-xl font-bold mb-4">Edit Banner</h2>
                        <form onSubmit={handleUpdate} className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <InputField label="Title 1" id="title1" name="title1" value={title1} className="border border-customGrey" onChange={e => setTitle1(e.target.value)} required />
                                <InputField label="Title 2" id="title2" name="title2" value={title2} className="border border-customGrey" onChange={e => setTitle2(e.target.value)} required />
                                <InputField label="Sub Title 1" id="subTitle1" name="subTitle1" value={subTitle1} className="border border-customGrey" onChange={e => setSubTitle1(e.target.value)} required />
                                <InputField label="Button Text" id="btn" name="btn" value={btn} className="border border-customGrey" onChange={e => setBtn(e.target.value)} required />
                                <InputField label="Category" id="category" name="category" value={category} className="border border-customGrey" onChange={e => setCategory(e.target.value)} required />
                                <InputField label="Order" id="order" name="order" type="number" value={order} className="border border-customGrey" onChange={e => setOrder(Number(e.target.value))} />
                                <div className="col-span-2">
                                    <label htmlFor="image" className="block mb-2">Banner Image</label>
                                    <input type="file" id="image" accept="image/*" onChange={handleImageChange} />
                                    {imageBase64 && (
                                        <img src={imageBase64} alt="Preview" className="w-24 h-24 object-cover rounded mt-2" />
                                    )}
                                </div>
                                <div className="col-span-2 flex items-center gap-6">
                                    <label>
                                        <input type="checkbox" checked={topBanner} onChange={() => setTopBanner(!topBanner)} /> Top Banner
                                    </label>
                                    <label>
                                        <input type="checkbox" checked={promotionalBanner} onChange={() => setPromotionalBanner(!promotionalBanner)} /> Promotional Banner
                                    </label>
                                </div>
                                <div className="col-span-2 flex items-center gap-6">
                                    <label>
                                        <input type="checkbox" checked={isActive} onChange={() => setIsActive(!isActive)} /> Active
                                    </label>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Button text={isSubmitting ? "Updating..." : "Update Banner"} btnType="submit" className="w-fit px-3 bg-blue-600 text-white rounded-md border border-customBlue" disabled={isSubmitting} />
                                <Button text="Cancel" btnType="button" className="w-fit px-3 bg-gray-400 text-white rounded-md border border-gray-400" onClick={handleCancelEdit} />
                            </div>
                        </form>
                    </div>
                )}
            </div>
        </Box>
    );
}