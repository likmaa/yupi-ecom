"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { toast } from "react-toastify";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Box from "../SharedComponents/Box";
import Button from "../SharedComponents/Button";

export default function BlogListPage() {
    const { user } = useAuth();
    const token = user.token;
    const router = useRouter();

    const [title, setTitle] = useState("");
    const [image, setImage] = useState<File | null>(null);
    const [imageBase64, setImageBase64] = useState<string>("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [blogs, setBlogs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [editBlog, setEditBlog] = useState<any | null>(null);

    // Tiptap editor instance
    const editor = useEditor({
        extensions: [StarterKit],
        content: "",
        editorProps: {
            attributes: {},
        },
        immediatelyRender: false,
    });

    // Fetch all blogs
    const fetchBlogs = () => {
        setLoading(true);
        fetch("http://localhost:4000/api/v1/blogs", {
            headers: { Authorization: token }
        })
            .then(res => res.json())
            .then(data => setBlogs(data.posts || []))
            .catch(() => toast.error("Failed to fetch blogs"))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchBlogs();
    }, []);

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

    // Handle Edit
    const handleEdit = (blog: any) => {
        setEditBlog(blog);
        setTitle(blog.title);
        setImageBase64(blog.Image || "");
        if (editor) editor.commands.setContent(blog.content || "");
    };

    // Handle Delete
    const handleDelete = (blog: any) => {
        if (!window.confirm("Are you sure you want to delete this blog?")) return;
        fetch(`http://localhost:4000/api/v1/blogs/${blog._id}`, {
            method: "DELETE",
            headers: { Authorization: token }
        })
            .then(res => {
                if (!res.ok) throw new Error("Failed to delete");
                toast.success("Blog deleted!");
                fetchBlogs();
            })
            .catch(() => toast.error("Failed to delete blog"));
    };

    // Handle Update (Edit Submit)
    const handleUpdate = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        const payload = {
            title,
            content: editor?.getHTML() || "",
            author: user.username || user.email || "Unknown",
            Image: imageBase64,
            isPublish: editBlog.isPublish,
        };

        fetch(`http://localhost:4000/api/v1/blogs/${editBlog._id}`, {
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
                toast.success("Blog updated successfully!");
                setEditBlog(null);
                setTitle("");
                setImage(null);
                setImageBase64("");
                if (editor) editor.commands.setContent("");
                fetchBlogs();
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
        setEditBlog(null);
        setTitle("");
        setImage(null);
        setImageBase64("");
        if (editor) editor.commands.setContent("");
    };

    return (
        <>
            <Box>
                <div className="container mx-auto p-6 max-w-4xl">
                    <h2 className="text-xl font-bold mb-4">Blogs List</h2>
                    {loading ? (
                        <div>Loading...</div>
                    ) : (
                        <table className="min-w-full bg-white border border-gray-200">
                            <thead>
                                <tr>
                                    <th className="py-2 px-4 border-b">Date</th>
                                    <th className="py-2 px-4 border-b">Title</th>
                                    <th className="py-2 px-4 border-b">Status</th>
                                    <th className="py-2 px-4 border-b">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {blogs.map((blog) => (
                                    <tr key={blog._id}>
                                        <td className="py-2 px-4 border-b">{blog.date ? new Date(blog.date).toLocaleString() : ""}</td>
                                        <td className="py-2 px-4 border-b">{blog.title}</td>
                                        <td className="py-2 px-4 border-b">{blog.isPublish ? "Published" : "Draft"}</td>
                                        <td className="py-2 px-4 border-b flex gap-2">
                                            <Button text="Edit" className="w-fit px-3 bg-yellow-500 text-white rounded-md border border-customBlue" btnType="button" onClick={() => handleEdit(blog)} />
                                            <Button text="Delete" className="w-fit px-3 bg-red-600 text-white rounded-md border border-customBlue" btnType="button" onClick={() => handleDelete(blog)} />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </Box>

            {/* Edit Form */}
            {editBlog && (
                <Box>
                    <div className="max-w-2xl mx-auto p-6 bg-white rounded shadow">
                        <h2 className="text-2xl font-bold mb-4">Edit Blog</h2>
                        <form onSubmit={handleUpdate} className="space-y-4">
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
                            <div className="flex gap-2">
                                <button
                                    type="submit"
                                    className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? "Updating..." : "Update Blog"}
                                </button>
                                <button
                                    type="button"
                                    className="bg-gray-400 text-white px-6 py-2 rounded hover:bg-gray-500"
                                    onClick={handleCancelEdit}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </Box>
            )}
        </>
    );
}