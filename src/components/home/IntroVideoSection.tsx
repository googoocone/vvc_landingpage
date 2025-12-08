import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function IntroVideoSection() {
    return (
        <section className="relative w-full bg-gray-100 -mt-10 pt-20 pb-24 px-4 md:px-6 rounded-t-[3rem] z-10">
            {/* Floating Navigation Tag - Positioned at top center */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] lg:w-[600px] z-20">
                <div className="flex items-center justify-evenly w-full h-[64px] bg-white rounded-full px-6 shadow-xl text-gray-800 text-base font-medium whitespace-nowrap overflow-x-auto no-scrollbar">
                    <Link href="#consult" className="flex font-bold items-center gap-1 hover:text-[#10a37f] transition-colors">
                        <span className="bg-teal-500 rounded-full w-2 h-2 inline-block"></span>
                        1:1 咨询
                    </Link>
                    <Link href="#reviews" className="font-bold hover:text-[#10a37f] transition-colors">
                        成功案例
                    </Link>
                    <Link href="#blog" className="font-bold hover:text-[#10a37f] transition-colors">
                        留学资讯
                    </Link>
                </div>
            </div>

            <div className="mx-auto w-full max-w-[1200px]">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 min-h-[435px]">
                    {/* Left: Video Placeholder */}
                    <div className="bg-white rounded-3xl flex items-center justify-center shadow-sm min-h-[300px] lg:min-h-auto text-gray-400">
                        小红书视频
                    </div>

                    {/* Right: Grid of Cards */}
                    <div className="flex flex-col gap-6">
                        {/* Top Row */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-full">
                            {/* Card 1: Consulting */}
                            <div className="relative bg-[#264e58] rounded-3xl p-8 flex flex-col justify-between text-white shadow-sm overflow-hidden group hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer">
                                <div>
                                    <h3 className="text-2xl font-bold mb-2">入学咨询</h3>
                                    <p className="text-sm opacity-80 leading-relaxed">
                                        随时随地为您解答<br />
                                        所有留学疑问
                                    </p>
                                </div>
                                <Link href="#consulting" className="inline-flex w-fit items-center rounded-full bg-[#1e3d45] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-black/20">
                                    立即咨询
                                </Link>
                            </div>

                            {/* Card 2: Success Stories */}
                            <div className="relative bg-[#8ea65a] rounded-3xl p-8 flex flex-col justify-between text-white shadow-sm overflow-hidden group hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer">
                                <div>
                                    <h3 className="text-2xl font-bold mb-2">VVC 成功案例</h3>
                                    <p className="text-sm opacity-80 leading-relaxed">
                                        VVC 独家留学申请<br />
                                        成功案例分享
                                    </p>
                                </div>
                                <Link href="#reviews" className="inline-flex w-fit items-center rounded-full bg-[#758a48] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-black/20">
                                    查看案例
                                </Link>
                            </div>
                        </div>

                        {/* Bottom Row: Guide */}
                        <div className="bg-white rounded-3xl p-8 flex flex-col sm:flex-row justify-between items-center gap-6 shadow-sm h-full hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer">
                            <div className="text-center sm:text-left">
                                <h3 className="text-3xl font-bold text-[#005667] mb-2">大邱高校完全指南</h3>
                                <p className="text-md text-gray-500">
                                    专为留学生打造的韩国大学生活指南
                                </p>
                            </div>
                            {/* Illustration Placeholder */}
                            <div className="flex-shrink-0">
                                <Image
                                    src="/illustrate01.png"
                                    alt="Illustration"
                                    width={140}
                                    height={100}
                                    className="object-contain"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
