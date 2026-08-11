"use client";

const openCalendly = () => {
    if (typeof window !== "undefined" && (window as any).Calendly) {
        (window as any).Calendly.showPopupWidget("https://calendly.com/prabhuaneeshr/20min");
    }
};

import { notFound } from "next/navigation";
import { useParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlobalBackground from "@/components/GlobalBackground";
import services, { getService } from "@/app/services/data";
import Link from "next/link";
import Animate from "@/components/ui/Animate";
import dynamic from "next/dynamic";
import Script from "next/script";

const HeroMouseSpotlight = dynamic(
    () => import("@/components/HeroMouseSpotlight"),
    { ssr: false }
);

type FaqItem = {
    question: string;
    answer: string;
};

function getFaqForService(label: string): FaqItem[] {
    const lower = label.toLowerCase();
    const base: FaqItem[] = [
        { question: "How quickly can we get started?", answer: "Most engagements start within 1–2 weeks. We agree on scope, assemble the right engineers, and begin with a focused kickoff session." },
        { question: "What timezone do your engineers work in?", answer: "We primarily work with overlap to European and North American timezones. We align on collaboration windows before the engagement begins." },
        { question: "Can we start small before committing long-term?", answer: "Yes. Many clients start with a smaller initial scope or a single vertical slice, then expand once they see how we work together." },
        { question: "Who owns the code and IP?", answer: "You do. All code, documentation, and artifacts we create as part of the engagement belong to you, with no vendor lock-in." },
    ];
    if (lower.includes("frontend") || lower.includes("front-end")) {
        return [{ question: "Which frontend stacks do you specialize in?", answer: "We focus on modern React and Next.js ecosystems with TypeScript, Tailwind, and component-driven design. We can also work within your existing design system." }, ...base];
    }
    if (lower.includes("fullstack") || lower.includes("full-stack")) {
        return [{ question: "Will you work with our existing backend, or build new services?", answer: "Both are possible. We can extend your current backend, or design and implement new services when that's the better move for your product roadmap." }, ...base];
    }
    if (lower.includes("backend") || lower.includes("back-end")) {
        return [{ question: "Do you work with monoliths, microservices, or both?", answer: "Both. We're pragmatic about architecture and will help you evolve your current setup instead of forcing a one-size-fits-all pattern." }, ...base];
    }
    if (lower.includes("devops")) {
        return [{ question: "Can you work within our existing cloud provider?", answer: "Yes. We commonly work with AWS, GCP, and Azure, and adapt to your current provider, tooling, and compliance requirements." }, ...base];
    }
    if (lower.includes("mobile")) {
        return [{ question: "Do you support both iOS and Android?", answer: "Yes. With React Native we target both platforms from a shared codebase, and we integrate cleanly with native modules when needed." }, ...base];
    }
    return base;
}

export default function ServicePage() {
    const params = useParams();
    const slug = params?.slug as string;
    const service = getService(slug);
    if (!service) notFound();

    return (
        <div className="flex min-h-screen flex-col bg-background selection:bg-[#0066ff] selection:text-[#f5f0e8] relative">
            {/* Calendly assets */}
            <link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet" />
            <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="lazyOnload" />
            <GlobalBackground />
            <HeroMouseSpotlight />
            <Navbar />
            <main className="grow pt-20 relative z-10">

                {/* ── Hero ─────────────────────────────────────────────────────── */}
                <section className="relative px-4 md:px-6 pt-28 md:pt-40 pb-20 md:pb-28 flex items-center min-h-[60vh]">
                    <div className="container mx-auto max-w-[1100px] relative z-10">
                        <Animate direction="up" duration={600} delay={80} threshold={0.05}>
                            <div className="inline-flex items-center gap-2 mb-8 border-[3px] border-[#0a0a0a] bg-white px-4 py-2 shadow-neo uppercase tracking-widest text-xs font-ibmplexmonomedium">
                                <span className="w-2 h-2 rounded-full bg-[#064ce2] animate-pulse" />
                                <span className="text-[#064ce2] font-black">
                                    {service.badge}
                                </span>
                            </div>
                        </Animate>

                        <Animate direction="up" duration={700} delay={160} threshold={0.05}>
                            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight text-foreground leading-[1.05] mb-6 font-dmsans uppercase" style={{ fontWeight: 950 }}>
                                {service.headline[0]}<br />
                                <span className="text-[#064ce2]">
                                    {service.headline[1]}
                                </span>
                            </h1>
                        </Animate>

                        <Animate direction="up" duration={700} delay={260} threshold={0.05}>
                            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-10 font-dmsans">
                                {service.description}
                            </p>
                        </Animate>

                        <Animate direction="up" duration={700} delay={340} threshold={0.05}>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <a href="#contact">
                                    <button className="bg-[#064ce2] text-white font-black text-sm px-8 py-3.5 uppercase tracking-widest transition-all cursor-pointer font-ibmplexmonomedium border-[3px] border-[#0a0a0a] shadow-neo hover:shadow-neo-lg hover:-translate-y-0.5 active:translate-y-0">
                                        Hire Now
                                    </button>
                                </a>
                                <a href="#how-it-works">
                                    <button className="bg-white text-black font-black text-sm px-8 py-3.5 uppercase tracking-widest transition-all cursor-pointer font-ibmplexmonomedium border-[3px] border-[#0a0a0a] shadow-neo hover:shadow-neo-lg hover:-translate-y-0.5 active:translate-y-0">
                                        See How It Works
                                    </button>
                                </a>
                            </div>
                        </Animate>
                    </div>
                </section>

                {/* ── Stats band ────────────────────────────────────────────────── */}
                <section className="px-6 py-14 font-dmsans">
                    <div className="container mx-auto max-w-[1100px] flex flex-col lg:flex-row items-center lg:items-stretch justify-between gap-10">
                        <Animate direction="up" duration={600} delay={0} threshold={0.1} className="flex flex-col justify-center">
                            <div className="max-w-sm space-y-2">
                                <p className="text-[10px] font-ibmplexmonomedium uppercase tracking-[0.22em] text-[#064ce2]">
                                    At a glance
                                </p>
                                <p className="text-foreground/70 text-base leading-relaxed">
                                    A focused {service.label.toLowerCase()} track with senior engineers, clear rates, and a calm process.
                                </p>
                            </div>
                        </Animate>
                        <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full items-stretch">
                            {service.stats.map(([val, lbl], i) => (
                                <Animate key={`${val}-${i}`} direction="up" duration={600} delay={i * 80} threshold={0.1} className="h-full">
                                    <div className="h-full border-[3px] border-[#0a0a0a] bg-[#B6C9E9] px-6 py-6 flex flex-col justify-between shadow-neo hover:shadow-neo-lg hover:-translate-y-0.5 transition-all">
                                        <span className="text-[10px] font-ibmplexmonomedium uppercase tracking-[0.18em] text-black/70 font-bold">{lbl}</span>
                                        <span className="text-3xl font-dmsans font-black text-black">{val}</span>
                                    </div>
                                </Animate>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── How it works ──────────────────────────────────────────────── */}
                <section id="how-it-works" className="py-24 px-6 font-dmsans">
                    <div className="container mx-auto max-w-[1100px]">
                        <Animate direction="up" duration={600} delay={0} threshold={0.1}>
                            <p className="text-[10px] font-ibmplexmonomedium uppercase tracking-[0.22em] text-[#064ce2] mb-3">Process</p>
                            <h2 className="text-4xl md:text-5xl font-dmsans font-black text-foreground mb-4 tracking-tight">How it works</h2>
                            <p className="text-foreground/60 text-lg mb-16 max-w-lg">A straightforward process from brief to results.</p>
                        </Animate>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
                            {service.steps.map((s, idx) => (
                                <Animate key={s.num} direction="up" duration={600} delay={idx * 80} threshold={0.1} className="h-full">
                                    <div className="h-full border-[3px] border-[#0a0a0a] bg-[#B6C9E9] p-8 flex flex-col justify-between shadow-neo hover:shadow-neo-lg hover:-translate-y-0.5 transition-all group">
                                        <div className="space-y-4">
                                            <span className="text-sm font-ibmplexmonomedium text-[#064ce2] font-black block">
                                                {String(idx + 1).padStart(2, "0")}
                                            </span>
                                            <h3 className="text-base font-dmsans font-black text-black leading-snug">{s.title}</h3>
                                        </div>
                                        <p className="text-black/80 text-sm leading-relaxed mt-4">{s.description}</p>
                                    </div>
                                </Animate>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── What you get ──────────────────────────────────────────────── */}
                <section className="py-24 px-6 font-dmsans">
                    <div className="container mx-auto max-w-[1100px]">
                        <div className="flex flex-col lg:flex-row items-start lg:items-stretch justify-between gap-12 mb-12">
                            <Animate direction="up" duration={600} delay={0} threshold={0.1} className="lg:w-[360px] shrink-0">
                                <div className="max-w-md">
                                    <p className="text-[10px] font-ibmplexmonomedium uppercase tracking-[0.22em] text-[#064ce2] mb-3">Included</p>
                                    <h2 className="text-4xl md:text-5xl font-dmsans font-black text-foreground mb-4 tracking-tight">
                                        What you get with {service.label}
                                    </h2>
                                    <p className="text-foreground/60 text-lg leading-relaxed">
                                        Senior-level execution wrapped in a process that keeps you in control of scope, quality, and timelines.
                                    </p>
                                </div>
                            </Animate>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1 w-full items-stretch">
                                {[
                                    { title: "Senior-only talent", body: "Every engineer has shipped real products in production. No juniors learning the basics on your time." },
                                    { title: "Clear communication", body: "Async-friendly updates, written docs, and demos that show progress instead of slides that promise it." },
                                    { title: "Modern practices", body: "Testing, code review, observability, and security are part of the engagement, not optional extras." },
                                ].map((card, i) => (
                                    <Animate key={card.title} direction="up" duration={600} delay={i * 80} threshold={0.1} className="h-full">
                                        <div className="h-full border-[3px] border-[#0a0a0a] bg-white px-6 py-6 flex flex-col justify-between shadow-neo hover:shadow-neo-lg hover:-translate-y-0.5 transition-all">
                                            <p className="text-xs font-ibmplexmonomedium uppercase tracking-[0.2em] text-black font-bold mb-3">{card.title}</p>
                                            <p className="text-sm text-black/70 leading-relaxed mt-auto">{card.body}</p>
                                        </div>
                                    </Animate>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── Benefits ──────────────────────────────────────────────────── */}
                <section className="py-24 px-6 font-dmsans">
                    <div className="container mx-auto max-w-[1100px]">
                        <div className="flex flex-col lg:flex-row gap-16 items-start">
                            <Animate direction="up" duration={600} delay={0} threshold={0.1}>
                                <div className="lg:w-[320px] shrink-0">
                                    <p className="text-[10px] font-ibmplexmonomedium uppercase tracking-[0.22em] text-[#064ce2] mb-3">Why us</p>
                                    <h2 className="text-4xl md:text-5xl font-dmsans font-black text-foreground mb-5 tracking-tight leading-tight">
                                        Why choose this service
                                    </h2>
                                    <p className="text-foreground/60 text-lg leading-relaxed">
                                        What makes our {service.label.toLowerCase()} offering different from the alternatives.
                                    </p>
                                </div>
                            </Animate>
                            <div className="flex-1 grid grid-cols-1 gap-4 w-full">
                                {service.benefits.map((b, i) => (
                                    <Animate key={b.num} direction="up" duration={600} delay={i * 80} threshold={0.1} className="w-full">
                                        <div className="border-[3px] border-[#0a0a0a] bg-[#B6C9E9] px-6 py-6 flex gap-6 items-start shadow-neo hover:shadow-neo-lg hover:-translate-y-0.5 transition-all">
                                            <span className="text-sm font-ibmplexmonomedium text-[#064ce2] font-black pt-0.5 shrink-0 w-8">{b.num}</span>
                                            <div>
                                                <h3 className="text-base font-dmsans font-black text-black mb-2">{b.title}</h3>
                                                <p className="text-black/80 text-sm leading-relaxed">{b.description}</p>
                                            </div>
                                        </div>
                                    </Animate>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── Schedule a call ───────────────────────────────────────────── */}
                <section className="py-24 px-6 font-dmsans">
                    <div className="container mx-auto max-w-[1100px]">
                        <Animate direction="up" duration={700} delay={0} threshold={0.1}>
                            <div className="border-[3px] border-[#0a0a0a] bg-[#B6C9E9] p-10 md:p-16 flex flex-col md:flex-row items-center gap-12 shadow-neo">

                                {/* Calendar icon */}
                                <div className="w-20 h-20 shrink-0 bg-[#0a0a0a] flex items-center justify-center border-[3px] border-[#0a0a0a] shadow-neo">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                                        <line x1="16" y1="2" x2="16" y2="6" />
                                        <line x1="8" y1="2" x2="8" y2="6" />
                                        <line x1="3" y1="10" x2="21" y2="10" />
                                    </svg>
                                </div>

                                {/* Copy */}
                                <div className="flex-1">
                                    <p className="text-[10px] font-ibmplexmonomedium uppercase tracking-[0.22em] text-[#064ce2] mb-3">
                                        20-Min Discovery Session
                                    </p>
                                    <h2 className="text-3xl md:text-4xl font-dmsans font-black text-black mb-3 tracking-tight leading-tight">
                                        Find your next {service.label} engineer.
                                    </h2>
                                    <p className="text-black/80 text-base md:text-lg leading-relaxed max-w-xl">
                                        Let&apos;s map out your {service.label.toLowerCase()} requirements, answer your questions, and match you with the right engineer — fast.
                                    </p>
                                </div>

                                {/* CTA */}
                                <button
                                    onClick={openCalendly}
                                    className="shrink-0 px-8 py-4 bg-[#064ce2] text-white font-black text-sm uppercase tracking-widest border-[3px] border-[#0a0a0a] shadow-neo hover:shadow-neo-lg hover:-translate-y-0.5 transition-all font-ibmplexmonomedium cursor-pointer whitespace-nowrap"
                                >
                                    Schedule a call →
                                </button>

                            </div>
                        </Animate>
                    </div>
                </section>

                {/* ── Other services ────────────────────────────────────────────── */}
                <section className="py-24 px-6 font-dmsans">
                    <div className="container mx-auto max-w-[1100px]">
                        <Animate direction="up" duration={600} delay={0} threshold={0.1}>
                            <p className="text-[10px] font-ibmplexmonomedium uppercase tracking-[0.22em] text-[#064ce2] mb-3">Explore</p>
                            <h2 className="text-4xl md:text-5xl font-dmsans font-black text-foreground mb-12 tracking-tight">Other services</h2>
                        </Animate>
                        <div className="flex flex-col gap-4">
                            {/* Deterministic shuffle seeded by slug — stable across SSG renders */}
                            {(() => {
                                const others = services.filter((s) => s.slug !== slug);
                                // Seed using slug char codes so each page gets a consistent but different order
                                const seed = slug.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
                                const shuffled = [...others].sort((a, b) => {
                                    const ha = (seed * 31 + a.slug.charCodeAt(0)) % 97;
                                    const hb = (seed * 31 + b.slug.charCodeAt(0)) % 97;
                                    return ha - hb;
                                });
                                return shuffled.slice(0, 4).map((s, i) => (
                                    <Animate key={s.slug} direction="up" duration={500} delay={i * 60} threshold={0.05}>
                                        <a
                                            href={`/services/${s.slug}`}
                                            className="border-[3px] border-[#0a0a0a] bg-[#f8f4ef] px-6 py-5 flex items-center justify-between gap-6 shadow-neo hover:shadow-neo-lg hover:-translate-y-0.5 transition-all group"
                                        >
                                            <div className="flex items-center gap-8">
                                                <span className="text-sm font-ibmplexmonomedium text-black/50 w-8 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                                                <span className="text-xl font-dmsans font-black text-black group-hover:text-[#064ce2] transition-colors">{s.label}</span>
                                            </div>
                                            <span className="text-black group-hover:text-[#064ce2] transition-colors text-sm font-ibmplexmonomedium font-bold">→</span>
                                        </a>
                                    </Animate>
                                ));
                            })()}

                            {/* "And more" row → /services */}
                            <Animate direction="up" duration={500} delay={260} threshold={0.05}>
                                <Link
                                    href="/services"
                                    className="border-[3px] border-[#064ce2] bg-white px-6 py-5 flex items-center justify-between gap-6 shadow-neo hover:shadow-neo-lg hover:-translate-y-0.5 transition-all group"
                                >
                                    <div className="flex items-center gap-8">
                                        <span className="text-sm font-ibmplexmonomedium text-[#064ce2] w-8 shrink-0">+</span>
                                        <span className="text-xl font-dmsans font-black text-[#064ce2]">And more — view all services</span>
                                    </div>
                                    <span className="text-[#064ce2] text-sm font-ibmplexmonomedium font-bold">→</span>
                                </Link>
                            </Animate>
                        </div>
                    </div>
                </section>

                {/* ── FAQ ───────────────────────────────────────────────────────── */}
                <section className="py-24 px-6 font-dmsans">
                    <div className="container mx-auto max-w-[1100px]">
                        <Animate direction="up" duration={600} delay={0} threshold={0.1}>
                            <div className="max-w-xl mb-12">
                                <p className="text-[10px] font-ibmplexmonomedium uppercase tracking-[0.22em] text-[#064ce2] mb-3">FAQ</p>
                                <h2 className="text-4xl md:text-5xl font-dmsans font-black text-foreground mb-4 tracking-tight">
                                    Frequently asked questions
                                </h2>
                                <p className="text-foreground/60 text-lg leading-relaxed">
                                    Straight answers to the things teams usually ask us before starting a {service.label.toLowerCase()} engagement.
                                </p>
                            </div>
                        </Animate>
                        <div className="space-y-4">
                            {getFaqForService(service.label).map((item, idx) => (
                                <Animate key={`${item.question}-${idx}`} direction="up" duration={500} delay={idx * 60} threshold={0.05}>
                                    <details className="group border-[3px] border-[#0a0a0a] bg-[#f8f4ef] px-6 py-4 shadow-neo hover:shadow-neo-lg transition-all">
                                        <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                                            <span className="text-sm md:text-base font-black text-black">{item.question}</span>
                                            <span className="text-xs font-ibmplexmonomedium text-black group-open:hidden">+</span>
                                            <span className="text-xs font-ibmplexmonomedium text-[#064ce2] hidden group-open:inline font-bold">−</span>
                                        </summary>
                                        <div className="mt-3 text-sm text-black/70 leading-relaxed">{item.answer}</div>
                                    </details>
                                </Animate>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── CTA ───────────────────────────────────────────────────────── */}
                <section id="contact" className="py-24 px-6 font-dmsans">
                    <div className="container mx-auto max-w-[1100px]">
                        <Animate direction="up" duration={700} delay={0} threshold={0.1}>
                            <div className="border-[3px] border-white bg-[#0a0a0a] text-white p-12 md:p-16 flex flex-col md:flex-row items-start justify-between gap-12 shadow-[8px_8px_0_#fff]">
                                <div className="max-w-xl">
                                    <p className="text-xs font-ibmplexmonomedium text-white uppercase tracking-widest mb-5">{service.label}</p>
                                    <h2 className="text-4xl md:text-5xl font-dmsans font-black mb-6 leading-[1.1] tracking-tight">
                                        {service.ctaHeadline}
                                    </h2>
                                    <p className="text-white/70 text-lg leading-relaxed mb-10">
                                        {service.ctaBody}
                                    </p>
                                    <Link
                                        href="/hire#brief"
                                        className="inline-flex bg-white text-black font-black text-sm px-8 py-3.5 uppercase tracking-widest border-[3px] border-white shadow-[6px_6px_0_#fff] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[4px_4px_0_#fff] transition-all font-ibmplexmonomedium"
                                    >
                                        Submit your brief
                                    </Link>
                                </div>

                                <div className="w-full md:w-[220px] shrink-0 border-[3px] border-white p-6 flex flex-col gap-4 bg-[#0a0a0a] shadow-[6px_6px_0_#fff]">
                                    <p className="text-xs font-ibmplexmonomedium text-white uppercase tracking-widest">At a glance</p>
                                    <div className="border-t-[3px] border-white pt-4 divide-y-[3px] divide-white">
                                        {service.stats.map(([val, lbl], i) => (
                                            <div key={i} className="py-3">
                                                <p className="text-2xl font-dmsans font-black text-white">{val}</p>
                                                <p className="text-xs text-white/70 mt-0.5">{lbl}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Animate>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
}
