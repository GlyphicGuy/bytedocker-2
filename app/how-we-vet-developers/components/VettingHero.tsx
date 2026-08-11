'use client';

import { useRouter } from "next/navigation";
import Image from "next/image";
import Animate from "@/components/ui/Animate";

export default function VettingHero() {
    const router = useRouter();

    const handleStartVetting = () => {
        router.push("/hire");
    };

    const handleSeeProcess = () => {
        const element = document.getElementById("top-vetted-developers");
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section className="relative px-6 pt-32 pb-24 bg-transparent overflow-hidden min-h-[60vh] flex items-center">
            <div className="container mx-auto max-w-[1400px] relative z-10 flex flex-col md:flex-row gap-16 items-center">
                <div className="flex-1 max-w-2xl">
                    <Animate direction="up" duration={700} delay={100} threshold={0.05}>
                        <p className="text-sm font-ibmplexmonomedium text-black uppercase tracking-widest mb-6">
                            The Top 1% Filter
                        </p>
                    </Animate>

                    <Animate direction="up" duration={700} delay={200} threshold={0.05}>
                        <h1 className="text-6xl md:text-8xl font-black tracking-tight text-black leading-[0.98] mb-8 font-dmsans">
                            Engineering Quality,<br />
                            <span className="text-[#0066ff]">Guaranteed.</span>
                        </h1>
                    </Animate>

                    <Animate direction="up" duration={700} delay={300} threshold={0.05}>
                        <p className="text-black/80 text-lg md:text-xl mb-10 max-w-2xl leading-relaxed font-dmsans">
                            Our multi-stage vetting process filters for deep technical expertise, robust architecture knowledge, and excellent communication skills.
                        </p>
                    </Animate>

                    <Animate direction="up" duration={700} delay={400} threshold={0.05}>
                        <div className="flex flex-wrap gap-4">
                            <button
                                onClick={handleStartVetting}
                                className="bg-black text-white font-black text-base px-8 py-4 uppercase tracking-widest border-[4px] border-black shadow-[6px_6px_0_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-none active:translate-x-1.5 active:translate-y-1.5 transition-all duration-150 font-ibmplexmonomedium cursor-pointer"
                            >
                                Start vetting
                            </button>
                            <button
                                onClick={handleSeeProcess}
                                className="bg-white text-black font-black text-base px-8 py-4 uppercase tracking-widest border-[4px] border-black shadow-[6px_6px_0_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-none active:translate-x-1.5 active:translate-y-1.5 transition-all duration-150 font-ibmplexmonomedium cursor-pointer"
                            >
                                See process
                            </button>
                        </div>
                    </Animate>
                </div>

                <Animate direction="up" duration={700} delay={260} threshold={0.05} className="hidden md:flex w-full md:w-[520px] shrink-0 items-center justify-center">
                    <div className="bg-white border-[4px] border-black shadow-[10px_10px_0_#000] p-6 rotate-1 hover:rotate-0 transition-transform duration-200 w-full aspect-[4/3] flex items-center justify-center overflow-hidden">
                        <Image
                            src="/illustrations/vetting-hero-neo.svg"
                            alt="Vetting checklist graphic"
                            width={520}
                            height={390}
                            className="w-full h-full object-contain"
                        />
                    </div>
                </Animate>
            </div>
        </section>
    );
}
