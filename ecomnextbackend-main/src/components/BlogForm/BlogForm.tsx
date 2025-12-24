"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { toast } from "react-toastify";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Box from "../SharedComponents/Box";
// import Button from "../SharedComponents/Button";

export default function AddBlogPage() {
    const { user } = useAuth();
    const token = user.token;
    const router = useRouter();

    const [title, setTitle] = useState("");
    const [image, setImage] = useState<File | null>(null);
    const [imageBase64, setImageBase64] = useState<string>("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [blogs, setBlogs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);


    // Tiptap editor instance
    const editor = useEditor({
        extensions: [StarterKit],
        content: "",
        editorProps: {
            attributes: {},
        },
        immediatelyRender: false,
    });

    // Convert image file to base64
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImage(file);

            const reader = new FileReader();
            reader.onloadend = () => {
                setImageBase64(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        const payload = {
            title,
            content: editor?.getHTML() || "",
            author: user.username || user.email || "Unknown",
            Image: imageBase64,
            isPublish: false,
        };

        fetch("http://localhost:4000/api/v1/blogs", {
            method: "POST",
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
                toast.success("Blog added successfully!");
                router.push("/blogs");
            })
            .catch((err) => {
                toast.error(err.message || "An error occurred");
            })
            .finally(() => {
                setIsSubmitting(false);
            });
    };


    return (
        <>
            <Box>
                <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow">
                    <h2 className="text-2xl font-bold mb-4">Add New Blog</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block font-medium mb-1">Title</label>
                            <input
                                type="text"
                                className="w-full border rounded px-3 py-2"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                                maxLength={100}
                            />
                        </div>
                        <div>
                            <label className="block font-medium mb-1">Content</label>
                            <div className="border rounded bg-white min-h-[120px] p-2">
                                {editor && <EditorContent editor={editor} />}
                            </div>
                        </div>
                        <div>
                            <label className="block font-medium mb-1">Image</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                            />
                            {imageBase64 && (
                                <img
                                    src={imageBase64}
                                    alt="Preview"
                                    className="mt-2 max-h-40"
                                />
                            )}
                        </div>
                        <button
                            type="submit"
                            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Submitting..." : "Add Blog"}
                        </button>
                    </form>
                </div>
            </Box>

        </>


    );
}