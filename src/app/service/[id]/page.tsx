import { createClient } from "@/lib/supabase/server";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ContentRenderer from "@/components/common/ContentRenderer";

export default async function ServiceDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const supabase = await createClient();

    // Fetch Data
    const { data: service } = await supabase.from("services").select("*").eq("id", id).single();

    if (!service) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold mb-4">Service not found</h1>
                    <Link href="/" className="text-blue-600 hover:underline">Return Home</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col bg-white">
            <Header />

            <main className="flex-1 pt-24">
                {/* Hero Section */}
                <section className={`relative py-20 px-5 ${service.bg_color || 'bg-blue-50'}`}>
                    <div className="max-w-4xl mx-auto text-center">
                        <Link href="/?section=services" className="inline-flex items-center text-gray-500 hover:text-gray-900 mb-8 transition-colors absolute top-10 left-5 md:left-10 lg:left-20">
                            <ArrowLeft size={20} className="mr-2" />
                            Back
                        </Link>

                        <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center text-5xl shadow-sm mx-auto mb-8">
                            {service.emoji}
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            {service.title}
                        </h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                            {service.description}
                        </p>
                    </div>
                </section>

                {/* Content Section */}
                <section className="py-16 px-5">
                    <div className="max-w-3xl mx-auto">
                        {service.content ? (
                            <ContentRenderer content={service.content} />
                        ) : (
                            <div className="text-center text-gray-400 py-20 italic bg-gray-50 rounded-2xl">
                                暂无详细内容
                            </div>
                        )}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}
