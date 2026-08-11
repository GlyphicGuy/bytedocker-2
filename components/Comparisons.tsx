"use client";

import Link from "next/link";
import Animate from "@/components/ui/Animate";

const plans = [
    {
        id: "01",
        badge: "Most Popular",
        model: "Development Pods",
        tagline: "A complete engineering team ready to build.",
        description:
            "Get a dedecated team assembled around your product, technology stack and roadmap. The pod works as an extension of your organisation.",
        cta: "Start Hourly",
        accent: "#064ce2",
        perks: [
            {
                icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                    </svg>
                ),
                label: "Dedicated engineering team"
            },
            {
                icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
                    </svg>
                ),
                label: "Pre-vetted talent"
            },
            {
                icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                ),
                label: "Your management"
            },
        ],
        highlights: [
            "Tech lead + specialized engineers",
            "One consolidated engagement with Bytedocker",
            "Flexible team scaling",
            "We provide the team, you run the engineering",
        ],
    },
    {
        id: "02",
        badge: "Flexible",
        model: "Contract",
        tagline: "Pay only for what you use.",
        description:
            "Spin up elite engineers on-demand. Perfect for audits, sprint boosts or exploratory builds where scope is still evolving.",
        cta: "Start Contract",
        accent: "#0a0a0a",
        featured: true,
        perks: [
            {
                icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="16" y1="13" x2="8" y2="13" />
                        <line x1="16" y1="17" x2="8" y2="17" />
                        <polyline points="10 9 9 9 8 9" />
                    </svg>
                ),
                label: "Built to the hour."
            },
            {
                icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                ),
                label: "NDA + IP protection"
            },
            {
                icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="20" x2="18" y2="10" />
                        <line x1="12" y1="20" x2="12" y2="4" />
                        <line x1="6" y1="20" x2="6" y2="14" />
                    </svg>
                ),
                label: "Live in under 18H"
            },
        ],
        highlights: [
            "Custom SLA agreement",
            "Trial period available",
            "Full source code handoff",
            "Direct team integration",
        ],
    },
    {
        id: "03",
        badge: "Long Term",
        model: "Full-Time",
        tagline: "Your team, our vetting.",
        description:
            "Embed dedicated, pre-vetted engineers into your existing team long-term engagement. They work you hours, use your tool and operate as an extension of your organisation.",
        cta: "Hire Full-Time",
        accent: "#064ce2",
        perks: [
            {
                icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <line x1="2" y1="12" x2="22" y2="12" />
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                ),
                label: "Dedicated engineers"
            },
            {
                icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                    </svg>
                ),
                label: "Team integration"
            },
            {
                icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                ),
                label: "Long-term engagement"
            },
        ],
        highlights: [
            "Full-time dedicated engineers",
            "Matched to your tech stack",
            "Work within your processes",
            "Direct communication with your team",
        ],
    },
];

const globalPerks = [
    {
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
        ),
        title: "Global Network",
        desc: "Engineers across 8+ countries, pre-vetted and ready to ship.",
    },
    {
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
            </svg>
        ),
        title: "Timezone Match",
        desc: "We match engineers to your team's overlap window — no 2 AM standups.",
    },
    {
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
        ),
        title: "Zero Risk Hiring",
        desc: "Trial periods, replacement guarantees, and full NDA protection on every engagement.",
    },
    {
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
        ),
        title: "Top 1% Talent",
        desc: "Grueling 7-stage vetting. Only the best make it into our active pool.",
    },
];

export default function Comparisons() {
    return (
        <section id="how-it-works" className="relative bg-transparent overflow-hidden">

            <div className="container mx-auto px-6 pt-16 md:pt-20 pb-20 md:pb-24 relative z-10">

                {/* Section Header */}
                <Animate direction="up" duration={650} delay={0}>
                    <div className="mb-16 md:mb-20">
                        <p className="font-ibmplexmonomedium text-[10px] uppercase tracking-widest text-accent-orange mb-4 font-bold">
                            / Hiring Models
                        </p>
                        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                            <h2 className="text-4xl md:text-6xl xl:text-7xl font-bold text-foreground uppercase tracking-tight leading-[1.05]">
                                Choose Your<br />
                                <span className="text-accent-orange">Engagement</span> Model.
                            </h2>
                        </div>
                    </div>
                </Animate>

                {/* 3 Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16 md:mb-24 items-stretch">
                    {plans.map((plan, i) => (
                        <Animate key={plan.id} direction="up" duration={650} delay={i * 100} className="h-full">
                            <div
                                className={`relative flex flex-col h-full group transition-all duration-300 border-[3px] border-[#0a0a0a] shadow-neo hover:shadow-neo-lg hover:-translate-y-1 ${plan.featured
                                    ? "bg-[#0a0a0a] text-[#f5f0e8]"
                                    : "bg-background text-foreground hover:bg-[#fafafa]"
                                    }`}
                            >
                                {/* Top accent bar */}
                                <div
                                    className={`h-[4px] w-full ${plan.featured ? "bg-accent-orange" : "bg-[#0a0a0a]/10 group-hover:bg-accent-orange transition-colors duration-300"}`}
                                />

                                <div className="flex flex-col flex-1 p-8 md:p-10 lg:p-12">

                                    {/* Badge + Number */}
                                    <div className="flex items-center justify-between mb-8">
                                        <span className={`text-[9px] font-ibmplexmonomedium font-bold uppercase tracking-widest px-3 py-1.5 border-[2px] ${plan.featured
                                            ? "border-accent-orange text-accent-orange"
                                            : "border-[#0a0a0a]/20 text-muted-foreground group-hover:border-accent-orange group-hover:text-accent-orange transition-colors"
                                            }`}>
                                            {plan.badge}
                                        </span>
                                        <span className={`text-5xl font-black leading-none select-none ${plan.featured ? "text-[#f5f0e8]/10" : "text-[#0a0a0a]/06"}`}>
                                            {plan.id}
                                        </span>
                                    </div>

                                    {/* Model title */}
                                    <h3 className={`text-4xl md:text-5xl font-black uppercase tracking-tight leading-none mb-3 ${plan.featured ? "text-[#f5f0e8]" : "text-foreground"}`}>
                                        {plan.model}
                                    </h3>
                                    <p className={`text-xs font-ibmplexmonomedium uppercase tracking-widest mb-6 ${plan.featured ? "text-accent-orange" : "text-accent-orange"}`}>
                                        {plan.tagline}
                                    </p>

                                    {/* Description */}
                                    <p className={`text-base md:text-lg font-dmsans leading-relaxed mb-8 ${plan.featured ? "text-[#f5f0e8]/70" : "text-muted-foreground"}`}>
                                        {plan.description}
                                    </p>

                                    {/* Perks row */}
                                    <div className="flex flex-col gap-3 mb-8">
                                        {plan.perks.map((perk) => (
                                            <div key={perk.label} className="flex items-center gap-3">
                                                <span className={`flex-shrink-0 ${plan.featured ? "text-accent-orange" : "text-accent-orange"}`}>{perk.icon}</span>
                                                <span className={`text-xs md:text-[13px] font-ibmplexmonomedium uppercase tracking-wide font-bold ${plan.featured ? "text-[#f5f0e8]/80" : "text-foreground/60"}`}>
                                                    {perk.label}
                                                </span>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Divider */}
                                    <div className={`h-[2px] w-full mb-8 ${plan.featured ? "bg-[#f5f0e8]/10" : "bg-[#0a0a0a]/08"}`} />

                                    {/* Highlights checklist */}
                                    <div className="flex flex-col gap-3 flex-1">
                                        {plan.highlights.map((h) => (
                                            <div key={h} className="flex items-start gap-3">
                                                <div className={`w-4 h-4 flex-shrink-0 flex items-center justify-center mt-1 ${plan.featured ? "text-accent-orange" : "text-accent-orange"}`}>
                                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                                        <path d="M2 7L5.5 10.5L12 4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg>
                                                </div>
                                                <span className={`text-base font-dmsans ${plan.featured ? "text-[#f5f0e8]/80" : "text-foreground/70"}`}>{h}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Animate>
                    ))}
                </div>

                {/* Global perks strip */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
                    {globalPerks.map((perk, i) => (
                        <Animate key={perk.title} direction="up" duration={600} delay={i * 80}>
                            <div
                                className={`flex flex-col items-center text-center gap-4 py-10 px-8 group transition-colors duration-300 ${i < globalPerks.length - 1 ? "border-b-[1px] md:border-b-0 md:border-r-[1px] border-[#0a0a0a]/15" : ""}`}
                            >
                                <div className="text-accent-orange transition-colors duration-300">
                                    {perk.icon}
                                </div>
                                <div className="flex flex-col items-center">
                                    <h4 className="text-base md:text-lg font-black uppercase tracking-tight text-accent-orange transition-colors duration-300 mb-2 font-ibmplexmonomedium">
                                        {perk.title}
                                    </h4>
                                    <p className="text-sm md:text-base text-muted-foreground transition-colors duration-300 font-dmsans leading-relaxed max-w-[200px]">
                                        {perk.desc}
                                    </p>
                                </div>
                            </div>
                        </Animate>
                    ))}
                </div>

            </div>
        </section>
    );
}
