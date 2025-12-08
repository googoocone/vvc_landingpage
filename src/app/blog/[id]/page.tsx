import { createClient } from "@/lib/supabase/server";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import { ArrowLeft, Calendar, FileText } from "lucide-react";
import ContentRenderer from "@/components/common/ContentRenderer";

export default async function BlogDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const supabase = await createClient();

    // Fetch Data
    const { data: post } = await supabase.from("posts").select("*").eq("id", id).single();

    if (!post) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">Post not found</h1>
                    <Link href="/" className="text-blue-600 hover:underline">Return Home</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Header />

            <main className="flex-1 pt-24 pb-20">
                <article className="max-w-3xl mx-auto px-5">
                    {/* Back Link */}
                    <Link href="/?section=blog" className="inline-flex items-center text-gray-500 hover:text-blue-600 mb-8 transition-colors group">
                        <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                        返回首页
                    </Link>

                    {/* Header Section */}
                    <header className="mb-12 text-center">
                        <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-6">
                            {post.category}
                        </div>
                        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                            {post.title}
                        </h1>
                        <p className="text-xl text-gray-500 mb-8 max-w-2xl mx-auto leading-relaxed">
                            {post.description}
                        </p>

                        <div className="flex items-center justify-center text-gray-400 text-sm gap-6 border-t border-b border-gray-200 py-4 max-w-lg mx-auto">
                            <div className="flex items-center">
                                <Calendar size={16} className="mr-2" />
                                {post.date}
                            </div>
                            {/* Optional: Add read time or author if available */}
                            {/* <div className="flex items-center">
                                <FileText size={16} className="mr-2" />
                                5 min read
                            </div> */}
                        </div>
                    </header>

                    {/* Content Section */}
                    <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12 min-h-[400px]">
                        {post.content ? (
                            <ContentRenderer content={post.content} />
                        ) : (
                            <div className="text-center text-gray-400 py-20 italic">
                                暂无详细内容
                            </div>
                        )}
                    </div>
                </article>
            </main>

            <Footer />
        </div>
    );
}
