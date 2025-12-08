"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";

const Editor = dynamic(() => import("@/components/admin/Editor"), { ssr: false });

export default function BlogForm({ post }: { post?: any }) {
    const [title, setTitle] = useState(post?.title || "");
    const [description, setDescription] = useState(post?.description || "");
    const [content, setContent] = useState(post?.content || "");
    const [category, setCategory] = useState(post?.category || "入学指南");
    const [gradient, setGradient] = useState(post?.gradient || "from-indigo-500 to-purple-500");
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const supabase = createClient();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const data = {
            title,
            description,
            content, // Save the content JSON string
            category,
            gradient,
        };

        let result;
        if (post?.id) {
            result = await supabase.from("posts").update(data).eq("id", post.id);
        } else {
            result = await supabase.from("posts").insert(data);
        }

        if (result.error) {
            alert("Error saving post: " + result.error.message);
            setLoading(false);
        } else {
            router.push("/admin/blogs");
            router.refresh();
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <Link href="/admin/blogs" className="flex items-center text-gray-500 hover:text-gray-800 mb-6 transition-colors">
                <ArrowLeft size={18} className="mr-1" />
                Back to Blogs
            </Link>

            <h1 className="text-3xl font-bold text-gray-800 mb-8">{post ? "Edit Post" : "New Post"}</h1>

            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-sm border space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                    <input
                        type="text"
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description (Short Summary)</label>
                    <textarea
                        required
                        rows={3}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                    <div className="min-h-[400px]">
                        <Editor
                            initialContent={content}
                            onChange={(newContent) => setContent(newContent)}
                            bucketName="blog-images"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        >
                            <option value="入学指南">入学指南</option>
                            <option value="奖学金">奖学金</option>
                            <option value="留学生活">留学生活</option>
                            <option value="其他">其他</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Gradient Style</label>
                        <select
                            value={gradient}
                            onChange={(e) => setGradient(e.target.value)}
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        >
                            <option value="from-indigo-500 to-purple-500">Indigo-Purple</option>
                            <option value="from-pink-500 to-rose-500">Pink-Rose</option>
                            <option value="from-cyan-400 to-blue-500">Cyan-Blue</option>
                            <option value="from-orange-400 to-red-500">Orange-Red</option>
                        </select>
                    </div>
                </div>

                <div className="pt-4">
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50"
                    >
                        {loading ? "Saving..." : "Save Post"}
                    </button>
                </div>
            </form>
        </div>
    );
}
