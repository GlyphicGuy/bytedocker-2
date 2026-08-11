import Animate from "@/components/ui/Animate";

const items = [
    {
        num: "01",
        title: "Accuracy over software",
        description: "AI is a useful tool, but we don't delegate our core competency to it. Every candidate undergoes a series of manual, human-led reviews.",
    },
    {
        num: "02",
        title: "Direct process, no bureaucracy",
        description: "You communicate directly with the developers you hire — establishing an organic team extension from day one.",
    },
    {
        num: "03",
        title: "Human-centric approach",
        description: "Our interviews evaluate emotional intelligence, teamwork, and cultural adaptability — not just coding ability.",
    },
    {
        num: "04",
        title: "No middleman cost",
        description: "Transparent billing with no hidden recruitment fees. You pay for execution and talent availability only.",
    },
];

export default function WhyChooseUs() {
    return (
        <section className="bg-transparent pt-10 pb-28 px-6 font-dmsans">
            <div className="container mx-auto max-w-[1200px]">
                <Animate direction="up" duration={700} delay={0}>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-dmsans font-black text-black mb-6 tracking-tight text-center whitespace-normal md:whitespace-nowrap">
                        Why companies trust our infrastructure?
                    </h2>
                </Animate>
                <Animate direction="up" duration={700} delay={100}>
                    <p className="text-black/70 text-lg mb-20 max-w-lg mx-auto text-center">
                        What sets working through Bytedocker apart from applying directly or through traditional agencies.
                    </p>
                </Animate>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 max-w-5xl mx-auto items-start">
                    {items.map((item, idx) => (
                        <Animate
                            key={item.num}
                            direction="up"
                            delay={idx * 100}
                            duration={700}
                            className={`w-full h-full ${idx % 2 === 1 ? "md:translate-y-12" : ""}`}
                        >
                            <div className="border-[4px] border-black bg-[#B6C9E9] p-8 md:p-10 flex flex-col gap-4 shadow-[8px_8px_0_#000] hover:translate-x-1.5 hover:translate-y-1.5 hover:shadow-[2px_2px_0_#000] transition-all duration-150 h-full group cursor-pointer relative overflow-hidden">
                                <span className="absolute -right-2 -bottom-4 text-7xl font-black font-ibmplexmonomedium text-black/10 select-none pointer-events-none group-hover:scale-110 transition-all duration-200">
                                    {item.num}
                                </span>
                                <span className="text-sm font-ibmplexmonomedium text-black font-black">{item.num}</span>
                                <h3 className="text-2xl md:text-3xl font-dmsans font-black text-black leading-snug">{item.title}</h3>
                                <p className="text-black/80 text-base leading-relaxed">{item.description}</p>
                            </div>
                        </Animate>
                    ))}
                </div>
            </div>
        </section>
    );
}
