import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import {
    ClipboardList,
    GraduationCap,
    Plane,
    Coins,
    Languages,
    Home,
    Trophy,
    Target,
    Gem,
    Plus,
    MessageCircle
} from 'lucide-react';

export async function Services() {
    const supabase = await createClient();
    const { data: dbServices } = await supabase
        .from("services")
        .select("*")
        .order("id", { ascending: true });

    const defaultServices = [
        {
            title: "留学咨询",
            description: "专业顾问一对一指导，为您量身定制最适合的留学方案",
            emoji: "📋",
            bgColor: "bg-blue-50",
        },
        {
            title: "名校申请",
            description: "针对清华、北大、复旦等顶尖名校的特别录取指导",
            emoji: "🎓",
            bgColor: "bg-orange-50",
        },
        {
            title: "签证办理",
            description: "繁琐的签证申请，我们为您快速准确地处理",
            emoji: "✈️",
            bgColor: "bg-purple-50",
        },
        {
            title: "奖学金申请",
            description: "中国政府奖学金及各类校内奖学金申请全攻略",
            emoji: "💰",
            bgColor: "bg-yellow-50",
        },
        {
            title: "语言培训",
            description: "HSK短期速成班，为留学生活打下坚实语言基础",
            emoji: "🗣️",
            bgColor: "bg-indigo-50",
        },
        {
            title: "当地安居",
            description: "接机、住宿、办卡等一站式落地安家服务",
            emoji: "🏠",
            bgColor: "bg-green-50",
        },
    ];

    const services = (dbServices && dbServices.length > 0) ? dbServices : defaultServices;

    return (
        <section id="services" className="py-24 bg-[#F8FAFC]">
            <div className="mx-auto w-full max-w-[1200px] px-4 md:px-6">
                <h2 className="text-4xl font-bold text-center mb-12 text-[#2C3E50]">我们的服务</h2>
                <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 pt-4 pb-8 md:pt-0 md:pb-0 md:overflow-visible no-scrollbar">
                    {services.map((service: any, index: number) => (
                        <Link
                            href={`/service/${service.id || index}`} // Fallback index for static data if no ID
                            key={index}
                            className="flex-none w-[85%] snap-center md:w-auto bg-white p-10 rounded-2xl text-center shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 block cursor-pointer"
                        >
                            <div className={`w-20 h-20 ${service.bgColor || service.bg_color || 'bg-blue-50'} rounded-2xl flex items-center justify-center mx-auto mb-5 text-4xl`}>
                                {service.emoji}
                            </div>
                            <h3 className="text-xl font-semibold mb-4 text-[#2C3E50]">{service.title}</h3>
                            <p className="text-gray-600 leading-relaxed">{service.description}</p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}