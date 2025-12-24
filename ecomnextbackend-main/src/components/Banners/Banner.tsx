"use client";
import React, { useState } from "react";
import InputField from "../SharedComponents/InputField";
import Button from "../SharedComponents/Button";
import { toast } from "react-toastify";
import Box from "../SharedComponents/Box";
import { useAuth } from "@/context/AuthContext";

export default function BannerForm({ onSuccess }: { onSuccess?: () => void }) {
  const [title1, setTitle1] = useState("");
  const [title2, setTitle2] = useState("");
  const [subTitle1, setSubTitle1] = useState("");
  const [btn, setBtn] = useState("");
  const [category, setCategory] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [topBanner, setTopBanner] = useState(false);
  const [promotionalBanner, setPromotionalBanner] = useState(false);
  const [order, setOrder] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useAuth();
  const token = user.token;
  const [image, setImage] = useState<File | string | null>(null);
  const [imageBase64, setImageBase64] = useState<string>("");

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => setImageBase64(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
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

      const response = await fetch("http://localhost:4000/api/v1/banner", {
        method: "POST",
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

      toast.success("Banner created successfully!");
      if (onSuccess) onSuccess();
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
    } catch (err: any) {
      toast.error(err.message || "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box>
      <div className="container mx-auto p-6 max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <InputField label="Title 1" id="title1" name="title1" value={title1} className="border border-customGrey" onChange={e => setTitle1(e.target.value)} required />
            <InputField label="Title 2" id="title2" name="title2" value={title2} className="border border-customGrey" onChange={e => setTitle2(e.target.value)} required />
            <InputField label="Sub Title 1" id="subTitle1" name="subTitle1" value={subTitle1} className="border border-customGrey" onChange={e => setSubTitle1(e.target.value)} required />
            <InputField label="Button Text" id="btn" name="btn" value={btn} className="border border-customGrey" onChange={e => setBtn(e.target.value)} required />
            <InputField label="Category" id="category" name="category" value={category} className="border border-customGrey" onChange={e => setCategory(e.target.value)} required />
            <InputField label="Order" id="order" name="order" type="number" value={order} className="border border-customGrey" onChange={e => setOrder(Number(e.target.value))} />
            <div className="col-span-2">
              <label htmlFor="image" className="block mb-2">Banner Image</label>
              <input type="file" id="image" accept="image/*" onChange={handleImageChange} required />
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
          <div className="flex justify-end">
            <Button text={isSubmitting ? "Submitting..." : "Add Banner"} btnType="submit" className="w-fit px-3 bg-green-500 text-white rounded-md border border-customBlue" disabled={isSubmitting} />
          </div>
        </form>
      </div>
    </Box>
  );
}