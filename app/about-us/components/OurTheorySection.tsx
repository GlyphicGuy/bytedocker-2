"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Animate from "@/components/ui/Animate";

const dilemmaCards = [
    {
        num: "01",
        problem: "Chasing the same bugs twice",
        impact: "Technical debt compounds. Every sprint feels like firefighting.",
        solutionTitle: "Anticipate Bottlenecks",
        solutionDescription: "Engineers who think systemically, catching architectural weaknesses before they become bugs.",
    },
    {
        num: "02",
        problem: "Acting as 'Chief Debugging Officer'",
        impact: "Your strategic vision takes a back seat to yesterday's production issues.",
        solutionTitle: "Prioritize Clean Code",
        solutionDescription: "Developers who build for long-term maintainability, not quick fixes that create tomorrow's crises.",
    },
    {
        num: "03",
        problem: "Preventable hotfixes steal roadmap time",
        impact: "Each hour spent on avoidable failures is an hour stolen from scaling strategy.",
        solutionTitle: "Scale by Design",
        solutionDescription: "Infrastructure and code built to handle growth, not collapse under unexpected traffic.",
    },
];

export default function OurTheorySection() {
    const stickyRef = useRef<HTMLDivElement>(null);
    const [revealedCount, setRevealedCount] = useState(0);
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            const el = stickyRef.current;
            if (!el) return;

            const rect = el.getBoundingClientRect();
            const totalScrollable = el.offsetHeight - window.innerHeight;
            if (totalScrollable <= 0) return;

            // Scrolled progress from 0 (top enters viewport) to 1 (reached bottom of sticky range)
            const scrolled = Math.max(0, Math.min(1, -rect.top / totalScrollable));
            setScrollProgress(scrolled);

            // Sequentially reveal solutions as user scrolls down:
            // 0.15+ -> Card 1, 0.45+ -> Card 2, 0.75+ -> Card 3
            let count = 0;
            if (scrolled >= 0.15) count = 1;
            if (scrolled >= 0.45) count = 2;
            if (scrolled >= 0.75) count = 3;

            setRevealedCount(count);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className="relative bg-transparent">

            {/* ── TOP SECTION: Poka-Yoke Foundation Intro ── */}
            <section className="py-12 px-6">
                <div className="container mx-auto max-w-[1200px]">
                    <Animate direction="up" duration={700} delay={0}>
                        <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-start">
                            <div className="lg:w-[480px] shrink-0">
                                <p className="text-sm font-ibmplexmonomedium text-[#0066ff] uppercase tracking-widest mb-3">
                                    Our foundation
                                </p>
                                <h2 className="text-4xl md:text-5xl font-dmsans font-black text-black tracking-tight leading-tight mb-4">
                                    Engineering for<br />
                                    <span className="text-[#064ce2]">Zero-Failure.</span>
                                </h2>
                                <p className="text-black/80 text-base md:text-lg leading-relaxed">
                                    Our theory is rooted in <span className="font-black text-black">Poka-Yoke</span> — a Japanese lean-manufacturing principle meaning <span className="font-black text-black">"mistake-proofing."</span> We apply it to talent: designing a hiring process so that errors are impossible by the time an engineer touches your codebase.
                                </p>
                            </div>

                            {/* Poka-Yoke pillars */}
                            <div className="flex-1 flex flex-col gap-4 w-full">
                                {[
                                    { label: "Prevention", body: "Design systems where errors are impossible to make in the first place." },
                                    { label: "Detection", body: "Catch problems instantly when they occur, minimising impact and response time." },
                                    { label: "Resilience", body: "Build safeguards so your system survives failures and maintains stability." },
                                ].map((p, i) => (
                                    <Animate key={p.label} direction="up" delay={i * 80} duration={700}>
                                        <div className="border-[3px] border-black bg-[#B6C9E9] p-6 shadow-[5px_5px_0_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0_#000] transition-all duration-150">
                                            <p className="font-dmsans font-black text-black text-lg md:text-xl mb-1.5">{p.label}</p>
                                            <p className="text-black/80 text-base md:text-lg leading-relaxed">{p.body}</p>
                                        </div>
                                    </Animate>
                                ))}
                            </div>
                        </div>
                    </Animate>
                </div>
            </section>

            {/* ── STICKY SCROLL SECTION: The Founder's Dilemma ── */}
            <div ref={stickyRef} className="relative h-[145vh]">

                {/* Pinned Viewport Container */}
                <div className="sticky top-0 h-screen flex flex-col justify-center px-6 overflow-hidden bg-transparent">
                    <div className="container mx-auto max-w-[1200px] w-full py-4">

                        {/* Title & Progress Header */}
                        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
                            <div>
                                <h3 className="text-3xl md:text-4xl font-dmsans font-black text-black tracking-tight mb-2">
                                    The Founder&apos;s Dilemma
                                </h3>
                                <p className="text-black/80 text-base md:text-lg max-w-2xl">
                                    If you&apos;re still debugging preventable issues, you have a talent problem — not a tech problem.
                                </p>
                            </div>

                            {/* Scroll Status Pill */}
                            <div className="shrink-0 flex items-center gap-3 bg-white border-[3px] border-black px-4 py-2 shadow-[4px_4px_0_#000]">
                                <div className="w-2.5 h-2.5 rounded-full bg-[#064ce2] animate-pulse" />
                                <span className="font-ibmplexmonomedium text-xs font-black uppercase tracking-widest text-black">
                                    Solutions Revealed: {revealedCount}/3
                                </span>
                            </div>
                        </div>

                        {/* Interactive Cards Container */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 mb-4">
                            {dilemmaCards.map((card, idx) => {
                                const isRevealed = idx < revealedCount;

                                return (
                                    <div
                                        key={card.num}
                                        className="group relative border-[4px] border-black bg-[#e2e2e2] shadow-[6px_6px_0_#000] hover:shadow-[3px_3px_0_#000] transition-all duration-300 overflow-hidden cursor-pointer min-h-[270px] md:min-h-[290px] p-6 flex flex-col justify-between select-none"
                                    >
                                        {/* DEFAULT STATE: The Problem */}
                                        <div className="flex flex-col justify-between h-full">
                                            <div>
                                                <div className="flex items-center justify-between mb-3 border-b-[2px] border-black/20 pb-2">
                                                    <span className="text-xs font-ibmplexmonomedium text-black/60 font-bold uppercase tracking-wider">The Problem</span>
                                                    <span className="text-base font-ibmplexmonomedium text-black/50 font-black">{card.num}</span>
                                                </div>
                                                <h4 className="text-lg md:text-xl font-dmsans font-black text-black mb-2 leading-tight">
                                                    {card.problem}
                                                </h4>
                                                <p className="text-black/75 text-sm leading-relaxed">
                                                    {card.impact}
                                                </p>
                                            </div>

                                            <div className="flex items-center justify-between border-t-[2px] border-black/20 pt-3 text-xs font-ibmplexmonomedium text-black/60 font-bold uppercase tracking-widest mt-4">
                                                <span>Scroll to fix</span>
                                                <span className="text-sm font-black">↓</span>
                                            </div>
                                        </div>

                                        {/* REVEALED SOLUTION STATE (Triggers on Scroll or Hover) */}
                                        <div
                                            className={`absolute inset-0 bg-[#064ce2] text-white p-6 flex flex-col justify-between transition-transform duration-500 ease-out z-10 ${isRevealed ? "translate-y-0" : "translate-y-full group-hover:translate-y-0"
                                                }`}
                                        >
                                            <div>
                                                <div className="flex items-center justify-between mb-3 border-b-[2px] border-white/20 pb-2">
                                                    <span className="text-xs font-ibmplexmonomedium text-[#B6C9E9] font-bold uppercase tracking-wider">Our Solution</span>
                                                    <span className="text-base font-ibmplexmonomedium text-[#B6C9E9] font-black">{card.num}</span>
                                                </div>
                                                <h4 className="text-lg md:text-xl font-dmsans font-black text-white mb-2 leading-tight">
                                                    {card.solutionTitle}
                                                </h4>
                                                <p className="text-white/90 text-sm leading-relaxed">
                                                    {card.solutionDescription}
                                                </p>
                                            </div>

                                            <div className="flex items-center justify-between border-t-[2px] border-white/20 pt-3 text-xs font-ibmplexmonomedium text-[#B6C9E9] font-bold uppercase tracking-widest mt-4">
                                                <span>Poka-Yoke Fix</span>
                                                <span className="text-base text-white font-black">✓</span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Sticky Progress Bar */}
                        <div className="w-full bg-black/10 h-1.5 border-[2px] border-black overflow-hidden mb-6">
                            <div
                                className="h-full bg-[#064ce2] transition-all duration-300 ease-out"
                                style={{ width: `${Math.round(scrollProgress * 100)}%` }}
                            />
                        </div>

                        {/* Tagline Banner */}
                        <div className="border-[4px] border-black bg-black p-5 md:p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-[6px_6px_0_#064ce2]">
                            <p className="text-white font-dmsans font-black text-base md:text-lg leading-snug max-w-lg">
                                We shift the burden of resilience from the founder to the engineer.
                            </p>
                            <Link
                                href="/our-theory"
                                className="shrink-0 inline-flex items-center gap-2 bg-white text-black font-black text-xs md:text-sm px-6 py-3 uppercase tracking-widest border-[3px] border-white shadow-[4px_4px_0_#064ce2] hover:translate-x-1 hover:translate-y-1 hover:shadow-none active:translate-x-1.5 active:translate-y-1.5 transition-all duration-150 font-ibmplexmonomedium"
                            >
                                Read the full theory
                                <span aria-hidden>→</span>
                            </Link>
                        </div>

                    </div>
                </div>
            </div>

        </div>
    );
}
