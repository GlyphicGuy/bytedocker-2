"use client";

import { useState, useEffect, useRef } from "react";
import Animate from "@/components/ui/Animate";

const steps = [
    {
        id: "source",
        step: "01",
        title: "Source",
        description:
            "Tell us your technical stack, team culture, and project milestones. We build a custom sourcing profile that scans our elite network of developers.",
        image: "/process/source.png",
    },
    {
        id: "screen",
        step: "02",
        title: "Screen",
        description:
            "We screen in 7 layers — technical fundamentals, live coding proficiency, and communication excellence — so you only meet the top 1%.",
        image: "/process/screen.png",
    },
    {
        id: "deploy",
        step: "03",
        title: "Deploy",
        description:
            "Once vetted, we match you with 1–3 hand-picked engineers ready to integrate. From shortlist to deployed in under 18 hours.",
        image: "/process/deploy.png",
    },
];

export default function Features() {
    const [activeIndex, setActiveIndex] = useState(0);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            const el = scrollRef.current;
            if (!el) return;

            const rect = el.getBoundingClientRect();
            const totalScrollable = el.offsetHeight - window.innerHeight;

            // How far we've scrolled into this element (clamped 0–1)
            const scrolled = Math.max(0, Math.min(1, -rect.top / totalScrollable));

            // Divide the 0–1 progress across 3 equal segments
            const idx = Math.min(steps.length - 1, Math.floor(scrolled * steps.length));
            setActiveIndex(idx);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const active = steps[activeIndex];

    return (
        // Tall scroll container — 300vh means ~1 viewport per step
        <div
            ref={scrollRef}
            id="process"
            style={{ height: `${steps.length * 100}vh` }}
            className="relative"
        >
            {/* Sticky panel pinned for the full scroll distance */}
            <div className="sticky top-0 h-screen flex items-center overflow-hidden bg-transparent">
                <div className="container mx-auto px-6 w-full">
                    <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 items-center">

                        {/* ── LEFT: heading + accordion ── */}
                        <div className="w-full lg:w-[42%] shrink-0 flex flex-col">

                            <Animate direction="up" duration={650} delay={0}>
                                <p className="font-ibmplexmonomedium text-[10px] uppercase tracking-widest text-accent-orange mb-3">
                                    The Bytedocker Process
                                </p>
                                <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold text-foreground uppercase tracking-tight leading-[1.05] mb-10 md:mb-12">
                                    The Engineering<br />Deployment Layer
                                </h2>
                            </Animate>

                            {/* Accordion */}
                            <div className="relative flex flex-col">

                                {/* Vertical connector line */}
                                <div className="absolute left-[19px] top-8 bottom-8 w-[2px] bg-[#0a0a0a]/10 z-0" />

                                {steps.map((step, i) => {
                                    const isActive = i === activeIndex;
                                    const isDone = i < activeIndex;
                                    return (
                                        <div
                                            key={step.id}
                                            className="relative z-10 flex gap-4 mb-4 last:mb-0"
                                        >
                                            {/* Step number circle */}
                                            <div
                                                className={`shrink-0 w-10 h-10 rounded-full border-[2px] flex items-center justify-center font-ibmplexmonomedium text-[11px] font-black tracking-widest transition-all duration-500 mt-[14px] ${
                                                    isActive
                                                        ? "bg-accent-orange border-accent-orange text-white scale-110"
                                                        : isDone
                                                        ? "bg-accent-orange/20 border-accent-orange/40 text-accent-orange"
                                                        : "bg-background border-[#0a0a0a]/20 text-[#0a0a0a]/30"
                                                }`}
                                            >
                                                {isDone ? (
                                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                        <polyline points="20 6 9 17 4 12" />
                                                    </svg>
                                                ) : (
                                                    step.step
                                                )}
                                            </div>

                                            {/* Tab card */}
                                            <div
                                                className={`flex-1 text-left rounded-none px-6 py-5 transition-all duration-500 border-l-[3px] ${
                                                    isActive
                                                        ? "border-l-accent-orange bg-accent-orange/[0.04]"
                                                        : isDone
                                                        ? "border-l-accent-orange/30 bg-transparent"
                                                        : "border-l-transparent"
                                                }`}
                                            >
                                                <h3
                                                    className={`text-xl md:text-2xl lg:text-3xl font-black uppercase tracking-tight transition-all duration-500 ${
                                                        isActive
                                                            ? "text-[#0a0a0a]"
                                                            : isDone
                                                            ? "text-[#0a0a0a]/50"
                                                            : "text-[#0a0a0a]/25"
                                                    }`}
                                                >
                                                    {step.title}
                                                </h3>

                                                {/* Description — expands when active */}
                                                <div
                                                    className={`overflow-hidden transition-all duration-600 ease-in-out ${
                                                        isActive ? "max-h-48 opacity-100 mt-3" : "max-h-0 opacity-0"
                                                    }`}
                                                >
                                                    <p className="text-base md:text-lg text-slate-500 leading-relaxed font-dmsans">
                                                        {step.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* ── RIGHT: image panel ── */}
                        <div className="flex-1 min-w-0 flex items-center justify-center">
                            <div className="relative w-full max-w-[520px] aspect-[3/2] border-[3px] border-[#0a0a0a] overflow-hidden shadow-neo-lg">
                                {/* Image layers — cross-fade by opacity */}
                                {steps.map((step, i) => (
                                    <div
                                        key={step.id}
                                        className="absolute inset-0 bg-cover bg-center bg-[#f5f0e8] transition-opacity duration-700"
                                        style={{
                                            backgroundImage: `url(${step.image})`,
                                            opacity: i === activeIndex ? 1 : 0,
                                        }}
                                    />
                                ))}

                                {/* Placeholder overlay */}
                                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-[#0a0a0a]/20 pointer-events-none">
                                    <svg width="48" height="48" viewBox="0 0 44 44" fill="none">
                                        <rect x="2" y="8" width="40" height="28" stroke="currentColor" strokeWidth="2" />
                                        <circle cx="14" cy="18" r="4" stroke="currentColor" strokeWidth="2" />
                                        <path d="M2 30L14 20L22 27L31 17L42 30" stroke="currentColor" strokeWidth="2" />
                                    </svg>
                                    <span className="font-ibmplexmonomedium text-[10px] uppercase tracking-widest font-black">
                                        /public/process/{active.id}.png
                                    </span>
                                </div>

                                {/* Step badge */}
                                <div className="absolute top-4 left-4 bg-accent-orange text-white font-ibmplexmonomedium text-[10px] font-black uppercase tracking-widest px-3 py-1.5 z-10 transition-all duration-300">
                                    {active.step} — {active.title}
                                </div>

                                {/* Progress bar at bottom */}
                                <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#0a0a0a]/10">
                                    <div
                                        className="h-full bg-accent-orange transition-all duration-500 ease-out"
                                        style={{ width: `${((activeIndex + 1) / steps.length) * 100}%` }}
                                    />
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}
