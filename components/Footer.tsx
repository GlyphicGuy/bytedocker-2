"use client";

import Link from "next/link";
import Animate from "@/components/ui/Animate";

export default function Footer() {
    const openScheduler = () => {
        if (typeof window !== "undefined" && (window as any).Calendly) {
            (window as any).Calendly.showPopupWidget("https://calendly.com/prabhuaneeshr/20min");
        }
    };

    return (
        <footer
            className="w-full text-foreground flex flex-col pt-4 md:pt-6 px-6 md:px-12 pb-12 overflow-hidden selection:bg-[#0a0a0a] selection:text-[#f5f0e8] relative"
            style={{
                background: "linear-gradient(to bottom, transparent 0%, var(--background) 70%)"
            }}
        >


            {/* Top Brand Section replaced with CTA */}
            <div className="relative py-10 md:py-14 flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12 w-full">
                <Animate direction="up" duration={650} delay={0} className="text-center md:text-left">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black tracking-tight text-foreground font-dmsans uppercase leading-[1.1] md:whitespace-nowrap">
                        You scrolled this far, you might as well <span className="text-accent-orange">say hi.</span>
                    </h2>
                </Animate>

                <Animate direction="up" duration={650} delay={120} className="shrink-0 w-full md:w-auto">
                    <button
                        onClick={openScheduler}
                        className="px-10 py-5 rounded-none bg-accent-orange text-white font-black text-sm md:text-base uppercase tracking-widest border-[3px] border-[#0a0a0a] shadow-neo hover:-translate-y-0.5 hover:shadow-neo-lg active:translate-y-0 transition-all cursor-pointer whitespace-nowrap w-full md:w-auto text-center"
                    >
                        Schedule a call
                    </button>
                </Animate>
            </div>

            {/* Divider Line */}
            <div className="w-full border-b border-[#0a0a0a]/10 mb-12 md:mb-16"></div>

            {/* Content Grid - Clean, borderless columns matching target design */}
            <Animate direction="up" duration={700} delay={80}>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-10 lg:gap-8 grow items-start text-left">

                    {/* Brand / Logo Column (spans 2 columns) */}
                    <div className="col-span-2 space-y-4">
                        <div className="flex items-center gap-2">
                            <h2 className="text-2xl font-montserrat font-bold tracking-tighter uppercase text-foreground">
                                bytedocker
                            </h2>
                        </div>
                        <p className="font-dmsans text-sm md:text-base text-foreground/60 leading-relaxed max-w-xs">
                            Bytedocker connects businesses with elite remote developers to build high-performance products.
                        </p>
                        {/* Social Icons */}
                        <div className="flex items-center gap-4 pt-2">
                            <Link href="#" aria-label="LinkedIn" className="text-foreground opacity-60 hover:opacity-100 hover:text-accent-orange transition-all">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c-0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                </svg>
                            </Link>
                            <Link href="#" aria-label="X" className="text-foreground opacity-60 hover:opacity-100 hover:text-accent-orange transition-all">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                                </svg>
                            </Link>
                            <Link href="#" aria-label="Instagram" className="text-foreground opacity-60 hover:opacity-100 hover:text-accent-orange transition-all">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                                </svg>
                            </Link>
                            <Link href="#" aria-label="Facebook" className="text-foreground opacity-60 hover:opacity-100 hover:text-accent-orange transition-all">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                                </svg>
                            </Link>
                            <Link href="#" aria-label="YouTube" className="text-foreground opacity-60 hover:opacity-100 hover:text-accent-orange transition-all">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.107C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.388.511a3.002 3.002 0 0 0-2.11 2.107C0 8.053 0 12 0 12s0 3.947.502 5.837a3.003 3.003 0 0 0 2.11 2.107C4.495 20.455 12 20.455 12 20.455s7.505 0 9.388-.511a3.003 3.003 0 0 0 2.11-2.107C24 15.947 24 12 24 12s0-3.947-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                </svg>
                            </Link>
                        </div>
                    </div>

                    {/* Hire Column */}
                    <div className="space-y-4">
                        <h4 className="font-dmsans font-bold text-base md:text-lg text-foreground">Hire</h4>
                        <div className="space-y-2">
                            <Link href="/#process" className="font-dmsans text-sm md:text-base text-foreground/60 hover:text-accent-orange transition-colors block">
                                Our Process
                            </Link>
                            <Link href="/how-we-vet-developers" className="font-dmsans text-sm md:text-base text-foreground/60 hover:text-accent-orange transition-colors block">
                                Vetting Standards
                            </Link>
                            <Link href="/hire" className="font-dmsans text-sm md:text-base text-foreground/60 hover:text-accent-orange transition-colors block">
                                Hire Now
                            </Link>
                        </div>
                    </div>

                    {/* Company Column */}
                    <div className="space-y-4">
                        <h4 className="font-dmsans font-bold text-base md:text-lg text-foreground">Company</h4>
                        <div className="space-y-2">
                            <Link href="/about-us" className="font-dmsans text-sm md:text-base text-foreground/60 hover:text-accent-orange transition-colors block">
                                About Us
                            </Link>
                            <Link href="/case-studies" className="font-dmsans text-sm md:text-base text-foreground/60 hover:text-accent-orange transition-colors block">
                                Case Studies
                            </Link>
                        </div>
                    </div>

                    {/* For Developers Column */}
                    <div className="space-y-4">
                        <h4 className="font-dmsans font-bold text-base md:text-lg text-foreground">For Developers</h4>
                        <div className="space-y-2">
                            <Link href="/for-developers" className="font-dmsans text-sm md:text-base text-foreground/60 hover:text-accent-orange transition-colors block">
                                Apply to Network
                            </Link>
                        </div>
                    </div>

                    {/* Resources Column */}
                    <div className="space-y-4">
                        <h4 className="font-dmsans font-bold text-base md:text-lg text-foreground">Resources</h4>
                        <div className="space-y-2">
                            <Link href="/faq-for-companies" className="font-dmsans text-sm md:text-base text-foreground/60 hover:text-accent-orange transition-colors block">
                                FAQ for Companies
                            </Link>
                        </div>
                    </div>

                    {/* Contact Column */}
                    <div className="space-y-4">
                        <h4 className="font-dmsans font-bold text-base md:text-lg text-foreground">Contact</h4>
                        <div className="space-y-3 font-dmsans text-sm md:text-base text-foreground/60 leading-relaxed text-left">
                            <div>
                                <p className="font-bold text-foreground mb-0.5">Email</p>
                                <Link href="mailto:contact@bytedocker.com" className="hover:text-accent-orange transition-colors break-all block">
                                    contact@bytedocker.com
                                </Link>
                            </div>
                            <div>
                                <p className="font-bold text-foreground mb-1">HQ</p>
                                <a
                                    href="https://www.google.com/maps/place/Bytedocker/@12.9715895,77.5914451,17z/data=!3m2!4b1!5s0x3bae16775b3b1d3d:0x5ce03bb2785b2a10!4m6!3m5!1s0xf7ff5c4e8e6969d:0x3c2f8aaec08d06b5!8m2!3d12.9715895!4d77.5960585!16s%2Fg%2F11y7gdrj3v?entry=ttu&g_ep=EgoyMDI2MDQwOC4wIKXMDSoASAFQAw%3D%3D"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-accent-orange transition-colors inline-flex items-center gap-1"
                                >
                                    Open in Maps ↗
                                </a>
                            </div>
                        </div>
                    </div>

                </div>
            </Animate>
            {/* Bottom Section - Copyright & Links */}
            <div className="mt-16 md:mt-20 pt-8 md:pt-10 border-t border-[#0a0a0a]/10 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] md:text-xs font-ibmplexmonomedium uppercase tracking-widest opacity-70 text-center md:text-left text-foreground">
                <p className="max-w-[250px] md:max-w-none font-bold">© 2026 BYTEDOCKER TALENT, ALL RIGHTS RESERVED.</p>

                <div className="flex items-center gap-6 md:gap-12">
                    <Link href="#" className="hover:opacity-100 transition-opacity font-bold hover:text-accent-orange">Privacy Policy</Link>
                    <Link href="#" className="hover:opacity-100 transition-opacity font-bold hover:text-accent-orange">Disclaimer</Link>
                </div>
            </div>

            <style jsx>{`
                @keyframes rotate-subtle {
                    0% {
                        transform: rotate(0deg);
                    }
                    100% {
                        transform: rotate(360deg);
                    }
                }

                @keyframes pulse-gentle {
                    0%, 100% {
                        opacity: 0.3;
                        transform: scale(1);
                    }
                    50% {
                        opacity: 0.6;
                        transform: scale(1.3);
                    }
                }

                @keyframes float-slow {
                    0%, 100% {
                        transform: translate(0, 0);
                    }
                    50% {
                        transform: translate(8px, -15px);
                    }
                }

                .animate-rotate-slow {
                    animation: rotate-subtle 20s linear infinite;
                }

                .animate-pulse-gentle {
                    animation: pulse-gentle 3s ease-in-out infinite;
                }

                .animate-float-slow {
                    animation: float-slow 6s ease-in-out infinite;
                }
            `}</style>
        </footer>
    );
}
