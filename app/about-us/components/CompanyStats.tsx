import Animate from "@/components/ui/Animate";

export default function CompanyStats() {
    const stats = [
        { value: "120+", label: "Developers placed globally" },
        { value: "8+", label: "Countries served" },
        { value: "97%", label: "Client retention rate" },
        { value: "2022", label: "Operating since" },
    ];

    return (
        <section className="bg-transparent py-12 px-6">
            <div className="container mx-auto max-w-[1200px]">
                <Animate direction="up" duration={700} delay={0}>
                    <h2 className="text-3xl md:text-4xl font-dmsans font-black text-black mb-8 tracking-tight">
                        Bytedocker by the numbers
                    </h2>
                </Animate>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
                    {stats.map((s, i) => (
                        <Animate key={i} direction="up" delay={i * 80} duration={700}>
                            <div className="border-[3px] border-black bg-[#B6C9E9] p-5 md:p-6 shadow-[5px_5px_0_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-[2px_2px_0_#000] transition-all duration-150 h-full flex flex-col justify-between">
                                <p className="text-3xl md:text-4xl font-dmsans font-black text-black mb-2">{s.value}</p>
                                <p className="text-xs font-ibmplexmonomedium text-black/80 uppercase tracking-wider leading-snug">{s.label}</p>
                            </div>
                        </Animate>
                    ))}
                </div>
            </div>
        </section>
    );
}
