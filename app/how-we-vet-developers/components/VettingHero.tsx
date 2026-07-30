'use client';

import { useRouter } from "next/navigation";
import Image from "next/image";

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
        <section className="relative px-6 pt-24 pb-16 bg-background overflow-hidden border-b-[3px] border-[#0a0a0a] min-h-[70vh] flex items-center">
            <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="grid-vet" width="36" height="36" patternUnits="userSpaceOnUse">
                            <path d="M 36 0 L 0 0 0 36" fill="none" stroke="black" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid-vet)" />
                </svg>
            </div>

            <div className="absolute -top-6 left-10 w-28 h-28 bg-accent-orange border-[3px] border-[#0a0a0a] rotate-6 shadow-neo"></div>
            <div className="absolute bottom-10 right-12 w-20 h-20 bg-[#ffffff] border-[3px] border-[#0a0a0a] -rotate-6 shadow-neo"></div>

            <div className="container mx-auto max-w-[1400px] relative z-10 flex flex-col md:flex-row gap-16 items-center">
                <div className="flex-1 max-w-2xl">
                    <div className="inline-flex items-center gap-3 mb-8 bg-[#ffffff] px-4 py-2 border-[3px] border-[#0a0a0a] shadow-neo uppercase tracking-widest text-xs font-ibmplexmonomedium">
                        <span className="w-8 h-8 bg-[#0a0a0a] text-[#f5f0e8] flex items-center justify-center text-[10px] font-black">BY</span>
                        <span className="text-foreground">The Top 1% Filter</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-black tracking-tight text-foreground leading-[0.95] mb-8 font-dmsans">
                        Engineering Quality,<br />
                        <span className="text-accent-orange">Guaranteed.</span>
                    </h1>

                    <p className="text-muted-foreground text-lg md:text-xl mb-10 max-w-2xl leading-relaxed font-dmsans">
                        Our multi-stage vetting process filters for deep technical expertise, robust architecture knowledge, and excellent communication skills.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <button onClick={handleStartVetting} className="bg-[#0a0a0a] hover:shadow-neo-lg text-[#f5f0e8] font-black text-base px-7 py-3.5 rounded-none transition-all font-ibmplexmonomedium border-[4px] border-[#0a0a0a] shadow-neo active:translate-y-0.5 uppercase tracking-widest text-xs">
                            Start vetting
                        </button>
                        <button onClick={handleSeeProcess} className="bg-[#ffffff] hover:shadow-neo-lg text-foreground font-black text-base px-7 py-3.5 rounded-none transition-all font-ibmplexmonomedium border-[4px] border-[#0a0a0a] shadow-neo active:translate-y-0.5 uppercase tracking-widest text-xs">
                            See process
                        </button>
                    </div>
                </div>

                <div className="w-full md:w-[520px] aspect-square md:aspect-[4/3] flex items-center justify-center border-[3px] border-[#0a0a0a] bg-[#ffffff] shadow-neo relative overflow-hidden">
                    <Image
                        src="/illustrations/vetting-hero-neo.svg"
                        alt="Vetting checklist graphic"
                        width={520}
                        height={520}
                        className="w-full h-full object-contain"
                    />
                </div>
            </div>
        </section>
    );
}
