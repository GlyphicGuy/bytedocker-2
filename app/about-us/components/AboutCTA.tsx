import Link from "next/link";
import Animate from "@/components/ui/Animate";

export default function AboutCTA() {
    return (
        <section className="bg-transparent py-24 px-6">
            <div className="container mx-auto max-w-[1200px]">
                <Animate direction="up" duration={700} delay={0}>
                    <div className="border-[4px] border-black bg-black p-12 md:p-16 flex flex-col md:flex-row items-start justify-between gap-12 shadow-[10px_10px_0_#064ce2]">
                        <div className="max-w-xl">
                            <p className="text-sm font-ibmplexmonomedium text-[#B6C9E9] uppercase tracking-widest mb-6">Work with us</p>
                            <h2 className="text-4xl md:text-5xl font-dmsans font-black mb-6 leading-[1.05] tracking-tight text-white">
                                Hire the engineers we spent years finding.
                            </h2>
                            <p className="text-white/70 text-lg leading-relaxed mb-10">
                                Years of building a talent network so you don&apos;t have to. Let us find your next great engineer.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link
                                    href="/hire"
                                    className="inline-flex items-center bg-white text-black font-black text-sm px-7 py-3.5 uppercase tracking-widest border-[4px] border-white shadow-[6px_6px_0_#064ce2] hover:translate-x-1 hover:translate-y-1 hover:shadow-none active:translate-x-1.5 active:translate-y-1.5 transition-all duration-150 font-ibmplexmonomedium"
                                >
                                    Hire a developer
                                </Link>
                                <Link
                                    href="/how-we-vet-developers"
                                    className="inline-flex items-center border-[4px] border-white text-white font-black text-sm px-7 py-3.5 uppercase tracking-widest bg-transparent shadow-[6px_6px_0_#064ce2] hover:translate-x-1 hover:translate-y-1 hover:shadow-none active:translate-x-1.5 active:translate-y-1.5 transition-all duration-150 font-ibmplexmonomedium"
                                >
                                    Learn our process
                                </Link>
                            </div>
                        </div>

                        <div className="w-full md:w-[240px] shrink-0 border-[4px] border-white/20 p-6 flex flex-col gap-4 bg-white/5">
                            <p className="text-sm font-ibmplexmonomedium text-[#B6C9E9] uppercase tracking-widest">Who we are</p>
                            <div className="border-t-[2px] border-white/20 pt-4 divide-y-[2px] divide-white/20">
                                {[
                                    ["India-founded", "Now global"],
                                    ["Human-led", "No AI screening"],
                                    ["4+ Years", "Of vetting experience"],
                                ].map(([bold, rest], i) => (
                                    <div key={i} className="py-3">
                                        <p className="text-sm font-dmsans font-black text-white">{bold}</p>
                                        <p className="text-xs font-ibmplexmonomedium text-white/50 mt-0.5">{rest}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </Animate>
            </div>
        </section>
    );
}
