"use client";

import { useState } from "react";

const steps = [
    {
        id: "source",
        step: "01",
        title: "Source",
        description:
            "Tell us your technical stack, team culture, and project milestones. We build a custom sourcing profile that scans our elite network of developers.",
        // ── Drop your image into /public/process/ and update the filename below ──
        image: "/process/source.png",
    },
    {
        id: "screen",
        step: "02",
        title: "Screen",
        description:
            "We screen in 7 layers — technical fundamentals, live coding proficiency, and communication excellence — so you only meet the top 1%.",
        // ── Drop your image into /public/process/ and update the filename below ──
        image: "/process/screen.png",
    },
    {
        id: "deploy",
        step: "03",
        title: "Deploy",
        description:
            "Once vetted, we match you with 1–3 hand-picked engineers ready to integrate. From shortlist to deployed in under 18 hours.",
        // ── Drop your image into /public/process/ and update the filename below ──
        image: "/process/deploy.png",
    },
];

export default function Features() {
    const [activeStep, setActiveStep] = useState("source");
    const active = steps.find((s) => s.id === activeStep) ?? steps[0];

    return (
        <section id="process" className="bg-transparent py-24 md:py-32">
            <div className="container mx-auto px-6">

                <div className="flex flex-col lg:flex-row gap-16 lg:gap-20 items-center">

                    {/* ── LEFT: heading + vertical accordion ── */}
                    <div className="w-full lg:w-[38%] shrink-0 flex flex-col">

                        <p className="font-ibmplexmonomedium text-[10px] uppercase tracking-widest text-accent-orange mb-3">
                            The Bytedocker Process
                        </p>
                        <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold text-foreground uppercase tracking-tight leading-[1.05] mb-12">
                            The Engineering<br />Deployment Layer
                        </h2>

                        {/* Accordion */}
                        <div className="relative flex flex-col">

                            {/* Vertical connector line */}
                            <div className="absolute left-[19px] top-8 bottom-8 w-[2px] bg-[#0a0a0a]/10 z-0" />

                            {steps.map((step) => {
                                const isActive = activeStep === step.id;
                                return (
                                    <div key={step.id} className="relative z-10 flex gap-4 mb-4 last:mb-0">

                                        {/* Step number circle — accent when active */}
                                        <div className={`shrink-0 w-10 h-10 rounded-full border-[2px] flex items-center justify-center font-ibmplexmonomedium text-[11px] font-black tracking-widest transition-all duration-300 mt-[14px] ${isActive
                                            ? "bg-accent-orange border-accent-orange text-white"
                                            : "bg-background border-[#0a0a0a]/20 text-[#0a0a0a]/30"
                                            }`}>
                                            {step.step}
                                        </div>

                                        {/* Tab card — left-border accent when active */}
                                        <div
                                            role="button"
                                            tabIndex={0}
                                            onClick={() => setActiveStep(step.id)}
                                            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setActiveStep(step.id)}
                                            className={`flex-1 text-left rounded-none px-6 py-5 transition-all duration-300 cursor-pointer border-l-[3px] ${isActive
                                                ? "border-l-accent-orange bg-accent-orange/[0.04]"
                                                : "border-l-transparent hover:border-l-accent-orange/30 hover:bg-[#0a0a0a]/[0.02]"
                                                }`}
                                        >
                                            <h3 className={`text-xl md:text-2xl lg:text-3xl font-black uppercase tracking-tight transition-colors duration-300 ${isActive ? "text-[#0a0a0a]" : "text-[#0a0a0a]/35"}`}>
                                                {step.title}
                                            </h3>

                                            {/* Expandable description — no CTA */}
                                            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isActive ? "max-h-40 opacity-100 mt-3" : "max-h-0 opacity-0"}`}>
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

                    {/* ── RIGHT: image placeholder ── */}
                    <div className="flex-1 min-w-0 flex items-center justify-center">

                        {/*
                            IMAGE PLACEHOLDER
                            ────────────────────────────────────────────────────
                            Folder: /public/process/
                            Files:  source.png  |  screen.png  |  deploy.png
                            Drop your images in that folder and they'll appear.
                            Recommended: 1200 × 800px (3:2 ratio)
                            ────────────────────────────────────────────────────
                        */}
                        <div className="relative w-full max-w-[520px] aspect-[3/2] border-[3px] border-[#0a0a0a] overflow-hidden shadow-neo-lg">
                            {/* Try loading the image; show placeholder if file missing */}
                            <div
                                key={active.id}
                                className="absolute inset-0 bg-cover bg-center transition-opacity duration-500 bg-[#f5f0e8]"
                                style={{ backgroundImage: `url(${active.image})` }}
                            />

                            {/* Placeholder overlay — sits behind if image loads, visible if not */}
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
                            <div className="absolute top-4 left-4 bg-accent-orange text-white font-ibmplexmonomedium text-[10px] font-black uppercase tracking-widest px-3 py-1.5 z-10">
                                {active.step} — {active.title}
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}
