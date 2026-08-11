import Animate from "@/components/ui/Animate";

const steps = [
    {
        num: "01",
        title: "Submit a request",
        description: "Tell us what you need. Share your tech stack, project details, and team context.",
    },
    {
        num: "02",
        title: "Get a CV in 18h",
        description: "We match you with the best available engineer from our pre-vetted talent pool — fast.",
    },
    {
        num: "03",
        title: "Interview",
        description: "Meet the candidate to ensure technical and cultural fit before making a decision.",
    },
    {
        num: "04",
        title: "Ready to work",
        description: "Onboard your new team member and hit the ground running without delays.",
    },
];

export default function FastProcessSteps() {
    return (
        <section className="py-28 px-6 bg-transparent font-dmsans">
            <div className="container mx-auto max-w-[1200px]">
                <Animate direction="up" duration={700} delay={0}>
                    <h2 className="text-5xl md:text-6xl xl:text-7xl font-dmsans font-black text-black mb-16 tracking-tight">
                        Things moving fast<br />at Bytedocker.
                    </h2>
                </Animate>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
                    {steps.map((step, idx) => (
                        <Animate key={step.num} direction="up" delay={idx * 100} duration={700} className={`w-full h-full ${idx % 2 === 1 ? "md:translate-y-6" : ""}`}>
                            <div className="border-[4px] border-black bg-[#B6C9E9] p-8 flex flex-col gap-6 shadow-[8px_8px_0_#000] hover:translate-x-1.5 hover:translate-y-1.5 hover:shadow-[2px_2px_0_#000] transition-all duration-150 h-full relative overflow-hidden group cursor-pointer">
                                <span className="absolute -right-2 -bottom-4 text-7xl font-black font-ibmplexmonomedium text-black/10 select-none pointer-events-none group-hover:scale-110 transition-all duration-200">
                                    {step.num}
                                </span>
                                <span className="text-sm font-ibmplexmonomedium text-black font-black">{step.num}</span>
                                <div>
                                    <h3 className="text-xl font-dmsans font-black text-black mb-2">{step.title}</h3>
                                    <p className="text-black/70 text-sm leading-relaxed">{step.description}</p>
                                </div>
                            </div>
                        </Animate>
                    ))}
                </div>
            </div>
        </section>
    );
}
