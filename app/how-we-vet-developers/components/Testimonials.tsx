import Animate from "@/components/ui/Animate";

const reviews = [
    {
        initials: "EC",
        quote: "Before we found Bytedocker, hiring senior engineers was a distraction taking away our core team's velocity. Their vetting pipeline genuinely delivers the quality they advertise — without compromises.",
        name: "Eric Collins",
        role: "CTO at TechBridge",
    },
    {
        initials: "AS",
        quote: "It's easy to test coding skills via remote tasks. What Bytedocker did perfectly was finding someone with deep autonomy who fit right into our asynchronous communication style.",
        name: "Amanda Seyfried",
        role: "VP Engineering at GrowthFlow",
    },
];

export default function Testimonials() {
    return (
        <section className="bg-transparent py-28 px-6 font-dmsans">
            <div className="container mx-auto max-w-[1200px]">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                    <Animate direction="up" duration={700} delay={0}>
                        <h2 className="text-5xl md:text-6xl xl:text-7xl font-dmsans font-black text-black tracking-tight max-w-md">
                            What clients have to say
                        </h2>
                    </Animate>
                    <Animate direction="up" duration={700} delay={100}>
                        <span className="text-sm font-ibmplexmonomedium text-black uppercase tracking-widest font-black">4.9 / 5 rating</span>
                    </Animate>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-start">
                    {reviews.map((r, i) => (
                        <Animate key={i} direction="up" delay={i * 120} duration={700} className={`w-full h-full ${i % 2 === 1 ? "md:translate-y-10" : ""}`}>
                            <div className="border-[4px] border-black bg-white p-10 flex flex-col justify-between gap-10 shadow-[8px_8px_0_#000] hover:translate-x-1.5 hover:translate-y-1.5 hover:shadow-[2px_2px_0_#000] transition-all duration-150 h-full border-l-[8px] border-l-[#0066ff]">
                                <p className="text-black/80 leading-relaxed text-lg">
                                    &ldquo;{r.quote}&rdquo;
                                </p>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-black flex items-center justify-center text-xs font-ibmplexmonomedium text-white font-black shrink-0">
                                        {r.initials}
                                    </div>
                                    <div>
                                        <p className="font-dmsans font-black text-black text-sm">{r.name}</p>
                                        <p className="text-xs font-ibmplexmonomedium text-black/50 uppercase tracking-widest mt-0.5">{r.role}</p>
                                    </div>
                                </div>
                            </div>
                        </Animate>
                    ))}
                </div>
            </div>
        </section>
    );
}
