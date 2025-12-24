"use client";
import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Box from "../SharedComponents/Box";
import InputField from "../SharedComponents/InputField";
import DropDown from "../SharedComponents/DropDown";
import Button from "../SharedComponents/Button";
import { toast } from "react-toastify";
import { useAuth } from "@/context/AuthContext";

export default function ProductForm({ onSuccess }: any) {
  const router = useRouter();
  const params = useParams();
  const productId = params?.id;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { user } = useAuth();
  const token = user.token;

  // Form state based on backend model
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [isNew, setIsNew] = useState(false);
  const [sale, setSale] = useState(false);
  const [discount, setDiscount] = useState("");
  const [variants, setVariants] = useState<any[]>([]);
  const [images, setImages] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [imgCover, setImgCover] = useState<string>("");
  const [categories, setCategories] = useState<any[]>([]);

  // Fetch categories
  useEffect(() => {
    fetch("http://localhost:4000/api/v1/categories")
      .then(res => res.json())
      .then(data => {
        setCategories(data.getAllCategories || []);
      })
      .catch(() => toast.error("Failed to fetch categories"));
  }, []);

  // Fetch product details if editing
  useEffect(() => {
    if (!productId) return;
    fetch(`http://localhost:4000/api/v1/products/${productId}`, {
      headers: { Authorization: token }
    })
      .then(res => res.json())
      .then(data => {
        const p = data.getSpecificProduct;
        setTitle(p.title ?? "");
        setDescription(p.description ?? "");
        setBrand(p.brand ?? "");
        setCategory(p.category ?? "");
        setPrice(p.price?.toString() ?? "");
        setIsNew(p.new ?? false);
        setSale(p.sale ?? false);
        setDiscount(p.discount?.toString() ?? "");
        setVariants(p.variants ?? []);
        setImgCover(p.imgCover ?? "");
        setExistingImages(p.images ?? []);
      })
      .catch(() => toast.error("Failed to fetch product"));
  }, [productId, token]);

  // Variant handlers
  const handleAddVariant = () => setVariants([...variants, {}]);
  const handleRemoveVariant = (idx: number) => setVariants(variants.filter((_: any, i: any) => i !== idx));
  const handleVariantChange = (idx: number, field: string, value: string | number | null) => {
    const updated = [...variants];
    updated[idx][field] = value;
    setVariants(updated);
  };

  // Image handlers
  const handleAddImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && (existingImages.length + images.length) < 10) {
      const file = e.target.files[0];
      setImages([...images, file]);
    } else {
      toast.error("You can only upload up to 10 images total.");
    }
  };

  const handleRemoveImage = (idx: number) => {
    setImages(images.filter((_, i) => i !== idx));
  };

  const handleRemoveExistingImage = (idx: number) => {
    setExistingImages(existingImages.filter((_, i) => i !== idx));
  };

  // Submit handler
  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    if (brand) formData.append("brand", brand);
    formData.append("category", category);
    formData.append("price", price);
    formData.append("new", isNew.toString());
    formData.append("sale", sale.toString());
    if (discount) formData.append("discount", discount);
    // Filter out empty variants
    const validVariants = variants.filter(variant => 
      variant.sku || variant.size || variant.color
    );
    if (validVariants.length > 0) formData.append("variants", JSON.stringify(validVariants));
    
    // Add existing images that weren't removed
    if (existingImages.length > 0) {
      formData.append("existingImages", JSON.stringify(existingImages));
    }
    
    // Add new images
    images.forEach((image) => {
      formData.append("images", image);
    });

    const isEdit = !!productId;
    const url = isEdit
      ? `http://localhost:4000/api/v1/products/${productId}`
      : "http://localhost:4000/api/v1/products";
    const method = isEdit ? "PUT" : "POST";

    fetch(url, {
      method,
      headers: {
        Authorization: token,
      },
      body: formData,
    })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) {
          if (data.message === "Validation Error" && Array.isArray(data.details)) {
            const errorMsg = data.details.map((err: any) => `${err.field}: ${err.message}`).join(", ");
            throw new Error(errorMsg);
          }
          throw new Error(data.message || "Request failed");
        }
        
        // Update state with new images from response
        if (data.product || data.updatedProduct) {
          const product = data.product || data.updatedProduct;
          if (product.imgCover) setImgCover(product.imgCover);
          if (product.images) setExistingImages(product.images);
          setImages([]); // Clear new images after successful upload
        }
        
        toast.success(data.message || (isEdit ? "Product updated successfully!" : "Product created successfully!"));
        if (onSuccess) onSuccess();
        router.push("/productlist");
      })
      .catch((err) => {
        toast.error(err.message ?? "An error occurred");
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <div className="container mx-auto p-6 max-w-full">
      <Box>
        <h2 className="text-2xl font-bold mb-6">{productId ? "Edit Product" : "Add Product"}</h2>
        <form onSubmit={handleAddProduct} className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <InputField 
              label="Title" 
              id="title" 
              name="title" 
              className="border border-customBorder" 
              value={title} 
              onChange={e => setTitle(e.target.value)} 
              required 
            />
            <InputField 
              label="Description" 
              id="description" 
              className="border border-customBorder" 
              name="description" 
              value={description} 
              onChange={e => setDescription(e.target.value)} 
              required 
            />
            <InputField 
              label="Brand" 
              id="brand" 
              name="brand" 
              className="border border-customBorder" 
              value={brand} 
              onChange={e => setBrand(e.target.value)} 
            />
            <DropDown 
              labelName="Category" 
              optionItems={categories.map(cat => cat.name)} 
              selectedValue={categories.find(cat => cat.slug === category)?.name || ""} 
              onChange={(value) => {
                const selectedCategory = categories.find(cat => cat.name === value);
                setCategory(selectedCategory?.slug || "");
              }} 
            />
            <InputField 
              label="Price" 
              id="price" 
              name="price" 
              className="border border-customBorder" 
              type="number" 
              value={price} 
              onChange={e => setPrice(e.target.value)} 
              required 
            />
            <InputField 
              label="Discount" 
              id="discount" 
              name="discount" 
              className="border border-customBorder" 
              type="number" 
              value={discount} 
              onChange={e => setDiscount(e.target.value)} 
            />
            <DropDown 
              labelName="New Product" 
              optionItems={["yes", "no"]} 
              selectedValue={isNew ? "yes" : "no"} 
              onChange={(value) => setIsNew(value === "yes")} 
            />
            <DropDown 
              labelName="On Sale" 
              optionItems={["yes", "no"]} 
              selectedValue={sale ? "yes" : "no"} 
              onChange={(value) => setSale(value === "yes")} 
            />
          </div>

          {/* Variants Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Product Variants (Optional)</h3>
            {variants.map((variant, idx) => (
              <div key={idx} className="grid grid-cols-5 gap-4 p-4 border rounded">
                {/*<InputField 
                  label="ID" 
                  value={variant.id || ""} 
                  className="border border-customBorder" 
                  onChange={e => handleVariantChange(idx, "id", e.target.value)} 
                /> */}
                <InputField 
                  label="SKU" 
                  value={variant.sku || ""} 
                  className="border border-customBorder" 
                  onChange={e => handleVariantChange(idx, "sku", e.target.value)} 
                />
                <InputField 
                  label="Size" 
                  value={variant.size || ""}
                  className="border border-customBorder"  
                  onChange={e => handleVariantChange(idx, "size", e.target.value)} 
                />
                <InputField 
                  label="Color" 
                  value={variant.color || ""} 
                  className="border border-customBorder" 
                  onChange={e => handleVariantChange(idx, "color", e.target.value)} 
                />
                <InputField 
                  label="Image Index" 
                  type="number" 
                  placeholder="Image position (0-based)" 
                  className="border border-customBorder" 
                  value={variant.image_id?.toString() ?? ""} 
                  onChange={e => handleVariantChange(idx, "image_id", e.target.value ? parseInt(e.target.value) : null)} 
                />
                <Button 
                  text="Remove" 
                  btnType="button" 
                  className="bg-red-500 text-white px-3 py-1 rounded" 
                  onClick={() => handleRemoveVariant(idx)} 
                />
              </div>
            ))}
            <Button 
              text="Add Variant" 
              btnType="button" 
              className="bg-blue-500 text-white px-4 py-2 rounded" 
              onClick={handleAddVariant} 
            />
          </div>

          {/* Images Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Product Images</h3>
            
            {/* Cover Image */}
            {imgCover && (
              <div className="mb-4">
                <h4 className="font-medium mb-2">Cover Image</h4>
                <div className="relative inline-block">
                  <img 
                    src={imgCover} 
                    alt="Cover" 
                    className="w-32 h-32 object-cover rounded border-2 border-blue-500" 
                  />
                  <span className="absolute -top-2 -left-2 bg-blue-500 text-white text-xs px-2 py-1 rounded">Cover</span>
                </div>
              </div>
            )}
            
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleAddImage} 
              className="border p-2 rounded" 
              disabled={(existingImages.length + images.length) >= 10}
            />
            {(existingImages.length + images.length) >= 10 && (
              <p className="text-red-500 text-sm">Maximum 10 images allowed</p>
            )}
            
            <div className="grid grid-cols-4 gap-4">
              {/* Existing Images */}
              {existingImages.map((imageUrl, idx) => (
                <div key={`existing-${idx}`} className="relative">
                  <img 
                    src={imageUrl} 
                    alt={`Existing ${idx + 1}`} 
                    className="w-full h-32 object-cover rounded" 
                  />
                  <Button 
                    text="×" 
                    btnType="button" 
                    className="absolute top-1 right-1 bg-red-500 text-white w-6 h-6 rounded-full text-xs" 
                    onClick={() => handleRemoveExistingImage(idx)} 
                  />
                  <span className="absolute bottom-1 left-1 bg-green-500 text-white text-xs px-1 rounded">Existing</span>
                </div>
              ))}
              
              {/* New Images */}
              {images.map((image, idx) => (
                <div key={`new-${idx}`} className="relative">
                  <img 
                    src={URL.createObjectURL(image)} 
                    alt={`New ${idx + 1}`} 
                    className="w-full h-32 object-cover rounded" 
                  />
                  <Button 
                    text="×" 
                    btnType="button" 
                    className="absolute top-1 right-1 bg-red-500 text-white w-6 h-6 rounded-full text-xs" 
                    onClick={() => handleRemoveImage(idx)} 
                  />
                  <span className="absolute bottom-1 left-1 bg-blue-500 text-white text-xs px-1 rounded">New</span>
                </div>
              ))}
            </div>
            
            <p className="text-sm text-gray-600">
              Total images: {existingImages.length + images.length}/10
              {existingImages.length > 0 && ` (${existingImages.length} existing, ${images.length} new)`}
            </p>
          </div>

          <div className="flex gap-4">
            <Button 
              text={isSubmitting ? "Submitting..." : (productId ? "Update Product" : "Add Product")} 
              btnType="submit" 
              className="bg-green-500 text-white px-6 py-2 rounded" 
              disabled={isSubmitting} 
            />
            <Button 
              text="Cancel" 
              btnType="button" 
              className="bg-gray-500 text-white px-6 py-2 rounded" 
              onClick={() => router.push("/productlist")} 
            />
          </div>
        </form>
      </Box>
    </div>
  );
}