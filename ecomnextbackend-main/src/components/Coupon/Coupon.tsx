"use client";
import React, { useState, useEffect } from "react";
import InputField from "../SharedComponents/InputField";
import Button from "../SharedComponents/Button";
import { toast } from "react-toastify";
import Box from "../SharedComponents/Box";
import CustomDatePicker from "../SharedComponents/CustomDatepicker";
import { useAuth } from "@/context/AuthContext";

export default function Coupon({ editCoupon, onSuccess }: any) {
  const [code, setCode] = useState(editCoupon?.code || "");
  const [expires, setExpires] = useState(editCoupon?.expires ? editCoupon.expires.substring(0, 10) : "");
  const [discount, setDiscount] = useState(editCoupon?.discount || "");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [coupons, setCoupons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const token = user.token;
  const email = user.email;

  // Fetch coupons
  const fetchCoupons = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:4000/api/v1/coupons", {
        headers: {
          Authorization: token,
        },
      });
      const data = await res.json();
      setCoupons(data.getAllCoupons || []);
    } catch (err) {
      toast.error("Failed to fetch coupons");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoupons();
    // eslint-disable-next-line
  }, []);

  const handleEdit = (coupon: any) => {
    // You can implement navigation or modal for editing
    toast.info(`Edit coupon: ${coupon.code}`);
  };

  const handleDelete = async (coupon: any) => {
    if (!window.confirm("Are you sure you want to delete this coupon?")) return;
    try {
      const res = await fetch(`http://localhost:4000/api/v1/coupons/${coupon._id}`, {
        method: "DELETE",
        headers: {
          Authorization: token,
        },
      });
      if (!res.ok) throw new Error("Delete failed");
      toast.success("Coupon deleted!");
      fetchCoupons();
    } catch (err) {
      toast.error("Failed to delete coupon");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("http://localhost:4000/api/v1/coupons", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({
          code,
          expires,
          discount: Number(discount),
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Request failed");
      }

      toast.success("Coupon created successfully!");
      if (onSuccess) onSuccess();
      setCode("");
      setExpires("");
      setDiscount("");
      fetchCoupons();
    } catch (err: any) {
      toast.error(err.message || "An error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Helper to check if coupon is expired
  const isExpired = (expires: string) => {
    return new Date(expires) < new Date();
  };

  return (
    <Box>
      <div className="container mx-auto p-6 max-w-lg">
        <form onSubmit={handleSubmit} className="space-y-6">
          <InputField
            label="Coupon Code"
            id="code"
            name="code"
            value={code}
            onChange={e => setCode(e.target.value)}
            className=" border border-customBorder"
            required
          />
          <InputField
            label="Discount (%)"
            id="discount"
            name="discount"
            type="number"
            value={discount}
            onChange={e => setDiscount(e.target.value)}
            className=" border border-customBorder"
            required
          />
          <CustomDatePicker
            label="Expiry"
            minDate={new Date()}
            maxDate={new Date(new Date().setFullYear(new Date().getFullYear() + 1))}
            selectedDate={new Date()}
            setSelectedDate={setExpires}
            customWrapperClass=" border border-customBorder"
            required
          />
          <div className="flex justify-end">
            <Button
              text={isSubmitting ? "Submitting..." : "Add Coupon"}
              className="w-fit px-3 bg-blue-600 text-white rounded-md border border-customBlue"
              btnType="submit"
              disabled={isSubmitting}
            />
          </div>
        </form>

        <div className="mt-10">
          <h2 className="text-xl font-bold mb-4">Coupons</h2>
          {loading ? (
            <div>Loading...</div>
          ) : (
            <table className="min-w-full bg-white border border-gray-200 text-sm">
              <thead>
                <tr>
                  <th className="py-2 px-4 border-b">Code</th>
                  <th className="py-2 px-4 border-b">Expires</th>
                  <th className="py-2 px-4 border-b">Discount (%)</th>
                  <th className="py-2 px-4 border-b">Actions</th>
                </tr>
              </thead>
              <tbody>
                {coupons.map((coupon) => {
                  const expired = isExpired(coupon.expires);
                  return (
                    <tr
                      key={coupon._id}
                      className={expired ? "bg-gray-200 text-gray-400 pointer-events-none opacity-60" : ""}
                    >
                      <td className="py-2 px-4 border-b">{coupon.code}</td>
                      <td className="py-2 px-4 border-b">
                        {coupon.expires ? new Date(coupon.expires).toLocaleDateString() : "-"}
                      </td>
                      <td className="py-2 px-4 border-b">{coupon.discount}</td>
                      <td className="py-2 px-4 border-b flex gap-2">
                        <Button
                          text="Edit"
                          btnType="button"
                          className="w-fit px-3 bg-yellow-500 text-white rounded-md border border-customBlue"
                          onClick={() => handleEdit(coupon)}
                          disabled={expired}
                        />
                        <Button
                          text="Delete"
                          btnType="button"
                          className="w-fit px-3 bg-red-600 text-white rounded-md border border-customBlue"
                          onClick={() => handleDelete(coupon)}
                          disabled={expired}
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </Box>

  );
}