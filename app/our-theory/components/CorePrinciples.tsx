export default function CorePrinciples() {
    return (
        <section className="bg-[#f5f0e8] py-20 px-6 font-dmsans">
            <div className="container mx-auto max-w-[1200px]">
                <div className="mb-12">
                    <h2 className="text-4xl md:text-5xl font-black text-[#0a0a0a] mb-8 tracking-tight uppercase">
                        What Is Poka-Yoke?
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Definition Box */}
                    <div className="border-[3px] border-[#0a0a0a] bg-[#ffffff] shadow-neo p-8">
                        <p className="text-[#ff8c00] font-ibmplexmonomedium text-xs uppercase tracking-widest font-black mb-4">
                            Pronounced: POH-kah YOH-kay
                        </p>
                        <h3 className="text-2xl font-black text-[#0a0a0a] mb-6 font-dmsans">
                            Japanese for "Mistake-Proofing"
                        </h3>
                        <p className="text-[#4a4a4a] leading-relaxed mb-6 font-dmsans">
                            Originally developed in lean manufacturing, Poka-Yoke is the art of designing a process so that errors are either <span className="font-black text-[#0a0a0a]">impossible to make</span> or <span className="font-black text-[#0a0a0a]">instantly detectable</span>.
                        </p>
                        <p className="text-[#4a4a4a] leading-relaxed font-dmsans">
                            In software engineering, this means moving beyond just fixing bugs to creating <span className="font-black text-[#0a0a0a]">defensive architecture</span> that protects your product roadmap from human error and technical debt.
                        </p>
                    </div>

                    {/* Core Tenets */}
                    <div className="space-y-4">
                        <div className="border-[3px] border-[#0a0a0a] bg-[#ff8c00] shadow-neo p-6">
                            <p className="font-black text-[#0a0a0a] text-lg font-dmsans mb-2">Prevention</p>
                            <p className="text-[#0a0a0a] text-sm leading-relaxed font-dmsans">
                                Design systems where errors are impossible to make in the first place.
                            </p>
                        </div>
                        <div className="border-[3px] border-[#0a0a0a] bg-[#ffffff] shadow-neo p-6">
                            <p className="font-black text-[#0a0a0a] text-lg font-dmsans mb-2">Detection</p>
                            <p className="text-[#4a4a4a] text-sm leading-relaxed font-dmsans">
                                Catch problems instantly when they occur, minimizing impact and response time.
                            </p>
                        </div>
                        <div className="border-[3px] border-[#0a0a0a] bg-[#ffffff] shadow-neo p-6">
                            <p className="font-black text-[#0a0a0a] text-lg font-dmsans mb-2">Resilience</p>
                            <p className="text-[#4a4a4a] text-sm leading-relaxed font-dmsans">
                                Build safeguards so your system survives failures and maintains stability.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

