import Link from "next/link";
import Animate from "@/components/ui/Animate";

export default function VettingCTA() {
    return (
        <section className="bg-black text-white py-24 px-6 font-dmsans">
            <div className="container mx-auto max-w-[1200px]">
                <Animate direction="up" duration={700} delay={0}>
                    <div className="border-[4px] border-white p-12 md:p-16 flex flex-col md:flex-row items-start justify-between gap-12 shadow-[8px_8px_0_#fff]">

                        <div className="max-w-xl">
                            <p className="text-sm font-ibmplexmonomedium text-white uppercase tracking-widest mb-6">Ready to hire</p>
                            <h2 className="text-4xl md:text-5xl font-dmsans font-black mb-6 leading-[1.1] tracking-tight">
                                Interview vetted developers waiting for your project.
                            </h2>
                            <p className="text-white/70 text-lg leading-relaxed mb-10">
                                Stop filtering through unqualified CVs. Start building with engineers that are already cleared.
                            </p>
                            <Link href="/hire">
                                <button className="bg-white text-black font-black text-base px-8 py-4 uppercase tracking-widest border-[4px] border-white shadow-[6px_6px_0_#fff] hover:translate-x-1 hover:translate-y-1 hover:shadow-none active:translate-x-1.5 active:translate-y-1.5 transition-all duration-150 font-ibmplexmonomedium cursor-pointer">
                                    Hire vetted developer
                                </button>
                            </Link>
                        </div>

                        <div className="w-full md:w-[260px] shrink-0 border-[4px] border-white p-6 flex flex-col gap-4 shadow-[6px_6px_0_#fff] bg-white/5">
                            <p className="text-xs font-ibmplexmonomedium text-white uppercase tracking-widest">By the numbers</p>
                            <div className="border-t-[4px] border-white pt-4 divide-y-[4px] divide-white">
                                <div className="pb-4">
                                    <p className="text-3xl font-black text-[#0066ff]">18h</p>
                                    <p className="text-sm text-white/70 mt-1">Average time to first CV</p>
                                </div>
                                <div className="pt-4 pb-4">
                                    <p className="text-3xl font-black text-[#0066ff]">Top 1%</p>
                                    <p className="text-sm text-white/70 mt-1">Of screened candidates placed</p>
                                </div>
                                <div className="pt-4">
                                    <p className="text-3xl font-black text-[#0066ff]">2022</p>
                                    <p className="text-sm text-white/70 mt-1">Vetting developers since</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </Animate>
            </div>
        </section>
    );
}
