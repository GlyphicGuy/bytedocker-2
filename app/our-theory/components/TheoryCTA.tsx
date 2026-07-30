import Link from "next/link";

export default function TheoryCTA() {
    const CheckmarkIcon = () => (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="18" cy="18" r="16" stroke="#0a0a0a" strokeWidth="2" fill="var(--accent-orange)" />
            <path d="M10 18L15 23L26 12" stroke="#0a0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );

    const LightningIcon = () => (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g stroke="var(--accent-orange)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2L24 14H32L14 32L10 18H2L18 2Z" />
            </g>
        </svg>
    );

    const RocketIcon = () => (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g stroke="var(--accent-orange)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2C18 2 12 8 12 15C12 22 18 30 18 30C18 30 24 22 24 15C24 8 18 2 18 2Z" />
                <path d="M12 24L8 32" />
                <path d="M24 24L28 32" />
                <circle cx="18" cy="12" r="2" fill="var(--accent-orange)" />
            </g>
        </svg>
    );

    const promises = [
        {
            title: "Zero Guesswork",
            description: "Pre-vetted talent ready to ship from day one. No onboarding surprises, no hidden gaps.",
            icon: CheckmarkIcon,
        },
        {
            title: "Total Uptime",
            description: "Architecture built to survive high-traffic launches, edge cases, and scaling challenges.",
            icon: LightningIcon,
        },
        {
            title: "Freedom to Scale",
            description: "You focus on the market. We ensure the engine never breaks when you need it most.",
            icon: RocketIcon,
        },
    ];

    return (
        <section className="bg-background py-20 px-6 font-dmsans">
            <div className="container mx-auto max-w-[1200px]">
                {/* Promise Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                    {promises.map((promise, index) => {
                        const IconComponent = promise.icon;
                        return (
                            <div
                                key={index}
                                className="border-[3px] border-[#0a0a0a] bg-[#ffffff] shadow-neo p-8"
                            >
                                <div className="mb-4">
                                    <IconComponent />
                                </div>
                                <h3 className="text-xl font-black text-foreground mb-3 font-dmsans">
                                    {promise.title}
                                </h3>
                                <p className="text-muted-foreground leading-relaxed font-dmsans text-sm">
                                    {promise.description}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Main CTA Box */}
                <div className="border-[3px] border-[#0a0a0a] bg-[#ffffff] shadow-neo p-12 md:p-16 relative overflow-hidden">
                    <div className="absolute -top-8 -right-8 w-32 h-32 bg-accent-orange border-[3px] border-[#0a0a0a] rotate-6 shadow-neo opacity-75"></div>
                    <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-[#0a0a0a] border-[3px] border-accent-orange -rotate-12 shadow-neo opacity-20"></div>

                    <div className="relative z-10 max-w-3xl">
                        <h2 className="text-4xl md:text-6xl font-black text-foreground mb-6 tracking-tight uppercase font-dmsans">
                            Stop Debugging.
                            <br />
                            <span className="text-accent-orange">Start Dominating.</span>
                        </h2>

                        <p className="text-muted-foreground text-lg md:text-xl mb-10 leading-relaxed font-dmsans max-w-2xl">
                            When your engineering layer is error-proofed, your business becomes market-proof. No preventable failures. No technical debt surprises. Just growth.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <Link href="/hire">
                                <button className="bg-[#0a0a0a] hover:shadow-neo-lg text-[#f5f0e8] font-black text-base px-8 py-4 rounded-none transition-all font-ibmplexmonomedium border-[4px] border-[#0a0a0a] shadow-neo active:translate-y-0.5 uppercase tracking-widest text-xs">
                                    Hire a Poka-Yoke Partner
                                </button>
                            </Link>
                            <Link href="/find-jobs">
                                <button className="bg-[#ffffff] hover:shadow-neo-lg text-foreground font-black text-base px-8 py-4 rounded-none transition-all font-ibmplexmonomedium border-[4px] border-[#0a0a0a] shadow-neo active:translate-y-0.5 uppercase tracking-widest text-xs">
                                    Explore Opportunities
                                </button>
                            </Link>
                        </div>

                        <div className="border-t-[2px] border-[#0a0a0a] pt-8">
                            <div className="flex flex-wrap items-center gap-3 text-sm font-ibmplexmonomedium uppercase tracking-widest font-black">
                                <div className="inline-flex">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <circle cx="8" cy="8" r="7" stroke="var(--accent-orange)" strokeWidth="1.5" />
                                        <path d="M4 8L6 10L12 4" stroke="var(--accent-orange)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <span className="text-foreground">Quality Guaranteed</span>
                                <span className="text-muted-foreground">·</span>
                                <div className="inline-flex">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <circle cx="8" cy="8" r="7" stroke="var(--accent-orange)" strokeWidth="1.5" />
                                        <path d="M4 8L6 10L12 4" stroke="var(--accent-orange)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <span className="text-foreground">Mistakes Prevented</span>
                                <span className="text-muted-foreground">·</span>
                                <div className="inline-flex">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <circle cx="8" cy="8" r="7" stroke="var(--accent-orange)" strokeWidth="1.5" />
                                        <path d="M4 8L6 10L12 4" stroke="var(--accent-orange)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <span className="text-foreground">Success Assured</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
