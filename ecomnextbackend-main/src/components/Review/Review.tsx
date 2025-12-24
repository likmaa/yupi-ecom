"use client";
import { useAuth } from "@/context/AuthContext";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Box from "../SharedComponents/Box";
import Button from "../SharedComponents/Button";

export default function Review() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState<string | null>(null);
  const [editStatus, setEditStatus] = useState<string>("");
  const [statusOptions, setStatusOptions] = useState<string[]>(["pending", "approved", "rejected"]);
  const { user } = useAuth();
  const token = user.token;

  // Fetch all possible status values from API
  // const fetchStatusOptions = () => {
  //   fetch("http://localhost:4000/api/v1/review/status-options", {
  //     headers: { Authorization: token },
  //   })
  //     .then((res) => res.json())
  //     .then((data) => setStatusOptions(data.statusOptions || []))
  //     .catch(() => setStatusOptions(["pending", "approved", "rejected"])); // fallback
  // };

  const fetchReviews = () => {
    setLoading(true);
    fetch("http://localhost:4000/api/v1/review", {
      headers: {
        Authorization: token,
      },
    })
      .then((res) => res.json())
      .then((data) => setReviews(data.getAllReviews || []))
      .catch(() => toast.error("Failed to fetch reviews"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchReviews();
    // fetchStatusOptions();
    // eslint-disable-next-line
  }, []);

  function renderStars(rate: number) {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <svg
          key={i}
          className="inline-block w-4 h-4"
          fill={i < rate ? "#facc15" : "#e5e7eb"}
          viewBox="0 0 20 20"
        >
          <polygon points="10,1 12.59,7.36 19.51,7.36 13.97,11.63 16.56,17.99 10,13.72 3.44,17.99 6.03,11.63 0.49,7.36 7.41,7.36" />
        </svg>
      );
    }
    return stars;
  }

  // Handle status change
  const handleStatusChange = (id: string, newStatus: string) => {
    setEditId(id);
    setEditStatus(newStatus);
  };

  // Save status update
  const handleSaveStatus = (review: any) => {
    fetch(`http://localhost:4000/api/v1/review/${review._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify({ status: editStatus }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to update status");
        toast.success("Status updated!");
        setEditId(null);
        fetchReviews();
      })
      .catch(() => toast.error("Failed to update status"));
  };

  // Handle delete
  const handleDelete = (review: any) => {
    if (!window.confirm("Are you sure you want to delete this review?")) return;
    fetch(`http://localhost:4000/api/v1/review/${review._id}`, {
      method: "DELETE",
      headers: { Authorization: token },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to delete");
        toast.success("Review deleted!");
        fetchReviews();
      })
      .catch(() => toast.error("Failed to delete review"));
  };

  // Handle edit (set dropdown)
  const handleEdit = (review: any) => {
    setEditId(review._id);
    setEditStatus(review.status);
  };

  // Cancel edit
  const handleCancelEdit = () => {
    setEditId(null);
    setEditStatus("");
  };

  return (
    <Box>
      <div className="container mx-auto p-6 max-w-5xl">
        <h2 className="text-xl font-bold mb-4">Product Reviews</h2>
        {loading ? (
          <div>Loading...</div>
        ) : (
          <table className="min-w-full bg-white border border-gray-200 text-sm">
            <thead>
              <tr>
                <th className="py-2 px-4 border-b">Text</th>
                <th className="py-2 px-4 border-b">Product ID</th>
                <th className="py-2 px-4 border-b">User</th>
                <th className="py-2 px-4 border-b">Rate</th>
                <th className="py-2 px-4 border-b">Status</th>
                <th className="py-2 px-4 border-b">Created At</th>
                <th className="py-2 px-4 border-b">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((review) => (
                <tr key={review._id}>
                  <td className="py-2 px-4 border-b">{review.text}</td>
                  <td className="py-2 px-4 border-b">{review.productId}</td>
                  <td className="py-2 px-4 border-b">
                    {review.userId?.name || review.userId || "-"}
                  </td>
                  <td className="py-2 px-4 border-b">
                    {renderStars(Number(review.rate))}
                  </td>
                  <td className="py-2 px-4 border-b">
                    {editId === review._id ? (
                      <div className="flex items-center gap-2">
                        <select
                          value={editStatus}
                          onChange={(e) => setEditStatus(e.target.value)}
                          className="border rounded px-2 py-1"
                        >
                          {statusOptions.map((status) => (
                            <option key={status} value={status}>
                              {status.charAt(0).toUpperCase() + status.slice(1)}
                            </option>
                          ))}
                        </select>
                        <Button
                          text="Save"
                          btnType="button"
                          className="bg-green-600 text-white px-2 py-1 rounded"
                          onClick={() => handleSaveStatus(review)}
                        />
                        <Button
                          text="Cancel"
                          btnType="button"
                          className="bg-gray-400 text-white px-2 py-1 rounded"
                          onClick={handleCancelEdit}
                        />
                      </div>
                    ) : (
                      <>
                        {review.status}
                        <Button
                          text="Edit"
                          btnType="button"
                          className="ml-2 bg-yellow-500 text-white px-2 py-1 rounded"
                          onClick={() => handleEdit(review)}
                        />
                      </>
                    )}
                  </td>
                  <td className="py-2 px-4 border-b">
                    {review.createdAt
                      ? new Date(review.createdAt).toLocaleString()
                      : "-"}
                  </td>
                  <td className="py-2 px-4 border-b">
                    <Button
                      text="Delete"
                      btnType="button"
                      className="bg-red-600 text-white px-2 py-1 rounded"
                      onClick={() => handleDelete(review)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Box>
  );
}