"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";

const Editor = dynamic(() => import("@/components/admin/Editor"), { ssr: false });

export default function ServiceForm({ service }: { service?: any }) {
    const [title, setTitle] = useState(service?.title || "");
    const [description, setDescription] = useState(service?.description || "");
    const [content, setContent] = useState(service?.content || "");
    const [emoji, setEmoji] = useState(service?.emoji || "📋");
    const [bgColor, setBgColor] = useState(service?.bg_color || "bg-blue-50");
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const supabase = createClient();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const data = {
            title,
            description,
            content, // Save content JSON
            emoji,
            bg_color: bgColor,
        };

        let result;
        if (service?.id) {
            result = await supabase.from("services").update(data).eq("id", service.id);
        } else {
            result = await supabase.from("services").insert(data);
        }

        if (result.error) {
            alert("Error saving service: " + result.error.message);
            setLoading(false);
        } else {
            router.push("/admin/services");
            router.refresh();
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <Link href="/admin/services" className="flex items-center text-gray-500 hover:text-gray-800 mb-6 transition-colors">
                <ArrowLeft size={18} className="mr-1" />
                Back to Services
            </Link>

            <h1 className="text-3xl font-bold text-gray-800 mb-8">{service ? "Edit Service" : "New Service"}</h1>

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
                    <label className="block text-sm font-medium text-gray-700 mb-1">Detailed Content</label>
                    <div className="min-h-[400px]">
                        <Editor
                            initialContent={content}
                            onChange={(newContent) => setContent(newContent)}
                            bucketName="service-images"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Emoji Icon</label>
                        <input
                            type="text"
                            value={emoji}
                            onChange={(e) => setEmoji(e.target.value)}
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none text-2xl"
                            placeholder="🎓"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Background Color (Tailwind)</label>
                        <select
                            value={bgColor}
                            onChange={(e) => setBgColor(e.target.value)}
                            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        >
                            <option value="bg-blue-50">Blue</option>
                            <option value="bg-orange-50">Orange</option>
                            <option value="bg-purple-50">Purple</option>
                            <option value="bg-yellow-50">Yellow</option>
                            <option value="bg-indigo-50">Indigo</option>
                            <option value="bg-green-50">Green</option>
                            <option value="bg-red-50">Red</option>
                        </select>
                    </div>
                </div>

                <div className="pt-4">
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50"
                    >
                        {loading ? "Saving..." : "Save Service"}
                    </button>
                </div>
            </form>
        </div>
    );
}
