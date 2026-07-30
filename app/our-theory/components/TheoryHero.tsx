import Link from "next/link";

export default function TheoryHero() {
    return (
        <section className="relative px-6 pt-24 pb-16 bg-background overflow-hidden border-b-[3px] border-[#0a0a0a] min-h-[70vh] flex items-center">
            <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <pattern id="grid-theory" width="36" height="36" patternUnits="userSpaceOnUse">
                            <path d="M 36 0 L 0 0 0 36" fill="none" stroke="black" strokeWidth="1" />
                        </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid-theory)" />
                </svg>
            </div>

            <div className="absolute top-12 right-20 w-32 h-32 bg-accent-orange border-[3px] border-[#0a0a0a] rotate-12 shadow-neo"></div>
            <div className="absolute bottom-20 left-10 w-24 h-24 bg-[#ffffff] border-[3px] border-[#0a0a0a] -rotate-6 shadow-neo"></div>

            <div className="container mx-auto max-w-[1400px] relative z-10 flex flex-col lg:flex-row gap-12 items-start lg:items-center">
                <div className="flex-1 max-w-3xl">
                    <div className="inline-flex items-center gap-3 mb-8 bg-[#ffffff] px-4 py-2 border-[3px] border-[#0a0a0a] shadow-neo uppercase tracking-widest text-xs font-ibmplexmonomedium">
                        <span className="w-8 h-8 bg-[#0a0a0a] text-[#f5f0e8] flex items-center justify-center text-[10px] font-black">BT</span>
                        <span className="text-foreground">Our Foundation</span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-black tracking-tight text-foreground leading-[1] mb-6 font-dmsans">
                        Engineering for<br />
                        <span className="text-accent-orange">Zero-Failure</span>
                    </h1>

                    <div className="inline-block border-[3px] border-[#0a0a0a] bg-accent-orange px-4 py-2 shadow-neo mb-8">
                        <p className="text-foreground font-black text-lg font-dmsans">
                            Beyond "Vetted." We Build for Resilience.
                        </p>
                    </div>

                    <p className="text-muted-foreground text-lg md:text-xl mb-10 max-w-2xl leading-relaxed font-dmsans">
                        Most hiring processes stop at technical competence. We start at architectural maturity. Our theory is rooted in the philosophy of <span className="font-black text-foreground">Poka-Yoke</span>—a commitment to building systems that are error-proof by design, ensuring your growth never stalls due to preventable failures.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <Link href="/hire">
                            <button className="bg-[#0a0a0a] hover:shadow-neo-lg text-[#f5f0e8] font-black text-base px-7 py-3.5 rounded-none transition-all font-ibmplexmonomedium border-[4px] border-[#0a0a0a] shadow-neo active:translate-y-0.5 uppercase tracking-widest text-xs">
                                Hire for Resilience
                            </button>
                        </Link>
                        <Link href="/how-we-vet-developers">
                            <button className="bg-[#ffffff] hover:shadow-neo-lg text-foreground font-black text-base px-7 py-3.5 rounded-none transition-all font-ibmplexmonomedium border-[4px] border-[#0a0a0a] shadow-neo active:translate-y-0.5 uppercase tracking-widest text-xs">
                                Learn Our Process
                            </button>
                        </Link>
                    </div>
                </div>

                {/* Image on right */}
                <div className="hidden lg:flex flex-1 items-center justify-center min-h-[500px]">
                    <img
                        src="/illustrations/pokayoke-blackoutline.png"
                        alt="Poka-Yoke concept illustration"
                        className="w-full h-auto max-w-md object-contain"
                    />
                </div>
            </div>
        </section>
    );
}

