"use client";

import Script from "next/script";
import Animate from "@/components/ui/Animate";

export default function CTA() {
    const openScheduler = () => {
        if (typeof window !== "undefined" && (window as any).Calendly) {
            (window as any).Calendly.showPopupWidget("https://calendly.com/prabhuaneeshr/20min");
        }
    };

    return (
        <section className="bg-transparent py-16 md:py-20 overflow-hidden">
            {/* Load CSS file safely */}
            <link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet" />

            <div className="container mx-auto px-6 max-w-[1400px] w-full">

                {/* Section label */}
                <Animate direction="up" duration={600} delay={0}>
                    <p className="font-ibmplexmonomedium text-[10px] uppercase tracking-widest text-accent-orange mb-10">
                        Book a Call
                    </p>
                </Animate>

                <div className="flex flex-col lg:flex-row gap-16 xl:gap-24 items-center">

                    {/* ── LEFT: heading + trust signals ── */}
                    <div className="w-full lg:w-[42%] shrink-0 flex flex-col gap-10">

                        <Animate direction="up" duration={650} delay={80}>
                            <div className="space-y-5">
                                <h2 className="text-4xl md:text-5xl xl:text-6xl font-black text-foreground uppercase tracking-tight leading-[1.02] font-dmsans">
                                    Let&apos;s Find Your<br />
                                    <span className="text-accent-orange">Next Engineer.</span>
                                </h2>
                                <p className="text-muted-foreground text-base md:text-lg font-dmsans leading-relaxed max-w-md">
                                    Pick a time that works for you. In 20 minutes we&apos;ll understand your requirements and discuss what's the best we can offer.
                                </p>
                            </div>
                        </Animate>

                        {/* Trust pills */}
                        <div className="flex flex-col gap-5">
                            {[
                                { label: "18H", desc: "Average time-to-shortlist" },
                                { label: "Top 1%", desc: "Engineers from our vetted network" },
                                { label: "No commitment", desc: "Free discovery call, no strings attached" },
                            ].map((item, i) => (
                                <Animate key={item.label} direction="left" duration={600} delay={160 + i * 80}>
                                    <div className="flex items-center py-2">
                                        <span className="font-ibmplexmonomedium text-sm md:text-base font-black uppercase tracking-widest text-accent-orange whitespace-nowrap shrink-0 w-[140px] md:w-[170px] text-right pr-5">
                                            {item.label}
                                        </span>
                                        <div className="w-[2px] h-6 bg-[#0a0a0a]/15 shrink-0" />
                                        <span className="font-dmsans text-base md:text-lg text-foreground leading-snug pl-5 text-left">
                                            {item.desc}
                                        </span>
                                    </div>
                                </Animate>
                            ))}
                        </div>
                    </div>

                    {/* ── RIGHT: Custom Scheduler Card & Loader ── */}
                    <Animate direction="right" duration={700} delay={100} className="flex-1 min-w-0 w-full">
                        <div className="border-[3px] border-[#0a0a0a] shadow-neo bg-[#ffffff] p-8 md:p-12 flex flex-col items-center justify-center text-center gap-6 min-h-[400px]">
                            <div className="w-16 h-16 border-[3px] border-[#0a0a0a] flex items-center justify-center bg-accent-orange shadow-neo-sm">
                                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                    <line x1="16" y1="2" x2="16" y2="6" />
                                    <line x1="8" y1="2" x2="8" y2="6" />
                                    <line x1="3" y1="10" x2="21" y2="10" />
                                </svg>
                            </div>
                            <h3 className="text-2xl md:text-3xl lg:text-4xl font-black uppercase tracking-tight text-foreground font-dmsans">
                                20-Min Discovery Session
                            </h3>
                            <p className="font-dmsans text-base md:text-lg text-muted-foreground max-w-md leading-relaxed">
                                Let&apos;s map out your remote engineering requirements and find the perfect match. Click below to schedule a time.
                            </p>
                            <button
                                onClick={openScheduler}
                                className="px-10 py-5 rounded-none bg-accent-orange text-white font-black text-sm md:text-base uppercase tracking-widest border-[3px] border-[#0a0a0a] shadow-neo hover:-translate-y-0.5 hover:shadow-neo-lg active:translate-y-0 transition-all cursor-pointer mt-2"
                            >
                                Schedule a call
                            </button>
                        </div>
                    </Animate>

                </div>
            </div>

            {/* Load script (so Calendly object is globally available) */}
            <Script
                src="https://assets.calendly.com/assets/external/widget.js"
                strategy="lazyOnload"
            />
        </section>
    );
}
