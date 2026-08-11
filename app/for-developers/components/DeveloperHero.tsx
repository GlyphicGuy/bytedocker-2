"use client";

import Link from "next/link";
import Image from "next/image";
import Animate from "@/components/ui/Animate";

export default function DeveloperHero() {
    const stats = [
        { label: "Active Developers", val: "120+" },
        { label: "Hours Logged", val: "10K+" },
        { label: "Avg. Engagement", val: "6+ Months" },
        { label: "Global Footprint", val: "8+" }
    ];

    return (
        <section className="relative px-6 pt-24 pb-16 bg-transparent overflow-hidden">

            <div className="container mx-auto max-w-[1400px] relative z-10">
                <div className="flex flex-col md:flex-row justify-between gap-12 lg:gap-16 items-center mb-16">
                    <div className="flex-1 max-w-2xl text-center md:text-left flex flex-col items-center md:items-start">
                        <Animate direction="up" duration={700} delay={100}>
                            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-foreground leading-[0.95] mb-8 font-dmsans uppercase">
                                The Remote Career <br />
                                <span className="text-accent-orange">You&apos;ve Earned.</span>
                            </h1>
                        </Animate>

                        <Animate direction="up" duration={700} delay={200}>
                            <p className="text-muted-foreground text-lg md:text-xl mb-10 max-w-2xl leading-relaxed font-dmsans mx-auto md:mx-0">
                                Skip the job boards. We match you with high-growth US startups that respect your craft and pay what you&apos;re worth.
                            </p>
                        </Animate>

                        <Animate direction="up" duration={700} delay={300}>
                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                                <Link href="/find-jobs#apply">
                                    <button className="bg-[#0a0a0a] text-[#f5f0e8] text-xs font-ibmplexmonomedium px-10 py-5 rounded-none border-[4px] border-[#0a0a0a] uppercase hover:shadow-neo-lg transition-all shadow-neo active:translate-y-0.5 cursor-pointer">
                                        Apply to Join
                                    </button>
                                </Link>
                                <Link href="/how-we-vet-developers">
                                    <button className="bg-background text-foreground border-[4px] border-[#0a0a0a] text-xs font-ibmplexmonomedium px-10 py-5 rounded-none uppercase hover:shadow-neo-lg transition-all shadow-neo active:translate-y-0.5 cursor-pointer">
                                        Our Vetting Process
                                    </button>
                                </Link>
                            </div>
                        </Animate>
                    </div>

                    <Animate direction="up" duration={700} delay={250} className="hidden md:flex w-full md:w-[480px] shrink-0 items-center justify-center">
                        <Image
                            src="/illustrations/developer-hero-neo.svg"
                            alt="Developer illustration"
                            width={480}
                            height={360}
                            className="w-full h-auto"
                            priority
                        />
                    </Animate>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-10 text-center">
                    {stats.map((stat, idx) => (
                        <Animate key={idx} direction="up" duration={600} delay={350 + idx * 80}>
                            <div className="space-y-2">
                                <p className="text-[10px] font-ibmplexmonomedium uppercase tracking-[0.2em] text-muted-foreground">
                                    {stat.label}
                                </p>
                                <p className="text-3xl md:text-4xl font-black text-accent-orange font-dmsans">
                                    {stat.val}
                                </p>
                            </div>
                        </Animate>
                    ))}
                </div>
            </div>
        </section>
    );
}
