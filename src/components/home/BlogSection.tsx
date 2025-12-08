import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap, Building2 } from "lucide-react";
import { createClient } from "@/lib/supabase/server";

const defaultBlogPosts = [
    {
        id: "static-1",
        category: "入学指南",
        title: "2026年中国大学入学申请完全指南",
        description: "想要进入中国名牌大学吗？为您整理最新招生简章、主要日程及注意事项。",
        date: "2024-11-20",
        gradient: "from-indigo-500 to-purple-500",
        // icon logic handled in render
    },
    {
        id: "static-2",
        category: "奖学金",
        title: "中国政府奖学金申请方法 A to Z",
        description: "公开留学生最青睐的中国政府奖学金申请资格、流程及录取秘籍。",
        date: "2024-11-18",
        gradient: "from-pink-500 to-rose-500",
    },
    {
        id: "static-3",
        category: "留学生活",
        title: "中国留学生活：出国前必知的一切",
        description: "从宿舍、饮食到文化适应！为准留学生准备的生动当地生活指南。",
        date: "2024-11-15",
        gradient: "from-cyan-400 to-blue-500",
    },
];

const getIconByCategory = (category: string) => {
    switch (category) {
        case "奖学金": return GraduationCap;
        case "留学生活": return Building2;
        default: return BookOpen;
    }
};

export async function BlogSection() {
    const supabase = await createClient();
    const { data: dbPosts } = await supabase.from("posts").select("*").order("date", { ascending: false }).limit(3);

    const blogPosts = (dbPosts && dbPosts.length > 0) ? dbPosts : defaultBlogPosts;

    return (
        <section id="blog" className="py-24 bg-white">
            <div className="mx-auto w-full max-w-[1200px] px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-gray-900">
                        留学资讯
                    </h2>
                    <p className="mt-4 text-lg text-gray-500">
                        查看最新的留学资讯和录取秘籍。
                    </p>
                </div>

                <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 pt-4 pb-8 md:pt-0 md:pb-0 md:overflow-visible no-scrollbar mb-12">
                    {blogPosts.map((post: any) => {
                        const Icon = getIconByCategory(post.category);
                        const gradient = post.gradient || "from-indigo-500 to-purple-500";

                        return (
                            <Link
                                key={post.id}
                                href={`/blog/${post.id}`}
                                className="flex-none w-[85%] snap-center md:w-auto group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-200 transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer block text-left"
                            >
                                {/* Image Area (Gradient Placeholder) */}
                                <div className={`h-48 w-full bg-gradient-to-br ${gradient} flex items-center justify-center`}>
                                    <Icon className="h-16 w-16 text-white/90 drop-shadow-sm transition-transform group-hover:scale-110 duration-500" />
                                </div>

                                <div className="flex flex-1 flex-col p-6 text-left">
                                    <div className="mb-4">
                                        <span className="inline-flex items-center rounded-full bg-blue-50 px-2.5 py-1.5 text-xs font-medium text-blue-700">
                                            {post.category}
                                        </span>
                                    </div>
                                    <h3 className="mb-2 text-xl font-bold text-gray-900 line-clamp-2 min-h-[3.5rem]">
                                        {post.title}
                                    </h3>
                                    <p className="mb-6 flex-1 text-sm text-gray-500 line-clamp-3">
                                        {post.description}
                                    </p>

                                    <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-auto">
                                        <span className="text-xs text-gray-400">
                                            {post.date}
                                        </span>
                                        <span className="flex items-center text-sm font-semibold text-blue-600 group-hover:text-blue-800 transition-colors">
                                            查看详情 <ArrowRight className="ml-1 h-3 w-3" />
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>

                <div className="flex justify-center">
                    <Link
                        href="/blog"
                        className="inline-flex h-12 items-center justify-center rounded-full border border-gray-300 bg-white px-8 text-base font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                        전체 보기
                    </Link>
                </div>
            </div>
        </section>
    );
}
