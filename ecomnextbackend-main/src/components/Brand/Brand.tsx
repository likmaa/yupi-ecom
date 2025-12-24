"use client";
import { useState } from "react";
import InputField from "../SharedComponents/InputField";
import Button from "../SharedComponents/Button";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import Box from "../SharedComponents/Box";
import { useAuth } from "@/context/AuthContext";

export default function BrandForm({ onSuccess }: any) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [image, setImage] = useState<File | string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useAuth();
  const token = user.token;

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const payload: any = { name };
      if (image) payload.Image = image;

      const response = await fetch("http://localhost:4000/api/v1/brands", {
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

      toast.success("Brand created successfully!");
      if (onSuccess) onSuccess();
      router.push("/brands");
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
          <div className="flex justify-end">
            <Button
              text={isSubmitting ? "Submitting..." : "Add Brand"}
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