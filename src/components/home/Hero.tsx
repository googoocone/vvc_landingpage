import Link from "next/link";
import { ArrowRight, Megaphone, Bell } from "lucide-react";

export function Hero() {
    return (
        <section className="relative w-full min-h-[600px] flex flex-col justify-center overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 z-0"
                style={{
                    backgroundImage: "url('/main_image.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                {/* Dark Overlay for readability */}
                <div className="absolute inset-0 bg-black/50" />
            </div>

            {/* Main Content */}
            <div className="relative z-10 w-full max-w-[1100px] mx-auto px-4 md:px-6 pt-20 pb-32">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12">

                    {/* Left Side: Recruitment Text */}
                    <div className="flex flex-col items-start gap-6 max-w-3xl text-white drop-shadow-lg">
                        <h2 className="text-xl md:text-[32px] text-shadow-lg opacity-90 font-medium">
                            别停留在那里。
                        </h2>
                        <h1 className="text-4xl md:text-[64px] font-bold leading-tight text-shadow-lg">
                            你的下一个校园是<br className="hidden md:block" />
                            真正的“名牌大学”。
                        </h1>

                        <div className="mt-2 space-y-2 text-xl opacity-90 text-shadow-lg font-light leading-relaxed">
                            <p>现在的舞台无法容纳你的无限可能。</p>
                            <p>在韩国顶尖大学实现更大的梦想吧。</p>
                        </div>

                        <Link
                            href="#consult"
                            className="mt-8 inline-flex h-14 items-center justify-center rounded-full bg-gradient-to-r from-[#089DAC] to-[#779D32] hover:opacity-90 px-10 text-lg font-bold text-white transition-opacity shadow-lg"
                        >
                            立即咨询
                        </Link>
                    </div>

                </div>
            </div>
        </section>
    );
}
