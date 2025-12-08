import { Landmark } from "lucide-react";
import Image from "next/image";

const partners = [
    {
        name: "경북대학교",
        englishName: "Kyungpook National University",
        image: "/kyungbook.png",
    },
    {
        name: "영남대학교",
        englishName: "Yeungnam University",
        image: "/youngnam.png",
    },
    {
        name: "대구한의대학교",
        englishName: "Daegu Haany University",
        image: "/daeguhan.png",
    },
    {
        name: "계명대학교",
        englishName: "Keimyung University",
        image: "/gaeryong.png",
    },
];

export function Partners() {
    return (
        <section className="py-24 bg-white border-t">
            <div className="mx-auto w-full max-w-[1200px] px-4 md:px-6">
                <h3 className="text-center text-3xl font-bold text-[#2C3E50] mb-12">
                    VVC Collaborating Universities
                </h3>
                <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-2 sm:gap-8 pt-4 pb-8 sm:pt-0 sm:pb-0 sm:overflow-visible no-scrollbar">
                    {partners.map((partner, index) => (
                        <div
                            key={index}
                            className="flex-none w-[85%] snap-center sm:w-auto flex flex-col items-center bg-white p-6 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow duration-300 border border-gray-100"
                        >
                            {/* Logo Area */}
                            <div className="w-full aspect-[1.8/1] bg-gray-100 rounded-2xl mb-6 flex items-center justify-center group overflow-hidden relative">
                                <Image
                                    src={partner.image}
                                    alt={partner.name}
                                    fill
                                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                                />
                            </div>

                            {/* Text Content */}
                            <div className="text-center">
                                <h4 className="text-xl font-bold text-gray-800 mb-2">
                                    {partner.name}
                                </h4>
                                <p className="text-xs text-slate-500 font-medium tracking-wide">
                                    {partner.englishName}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
