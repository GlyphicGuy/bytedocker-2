import Animate from "@/components/ui/Animate";

export default function OurMission() {
    const values = [
        {
            num: "01",
            title: "Quality over quantity",
            description: "We'd rather place one excellent developer than ten mediocre ones. Every placement reflects our reputation.",
        },
        {
            num: "02",
            title: "Human-first vetting",
            description: "No automated screening. Every candidate is assessed by a human interviewer who has actually built software in production.",
        },
        {
            num: "03",
            title: "Transparent by default",
            description: "No hidden fees, no mysterious matchmaking. We show our process, our pricing, and our reasoning.",
        },
        {
            num: "04",
            title: "Long-term thinking",
            description: "We care about what happens after the hire. Our team stays in contact with both the client and developer post-placement.",
        },
    ];

    return (
        <section className="bg-transparent pt-24 pb-12 px-6">
            <div className="container mx-auto max-w-[1200px]">
                <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-start">
                    <div className="lg:w-[420px] shrink-0">
                        <Animate direction="up" duration={700} delay={0}>
                            <h2 className="text-4xl md:text-5xl font-dmsans font-black text-black mb-4 tracking-tight leading-tight">
                                Our mission
                            </h2>
                        </Animate>
                        <Animate direction="up" duration={700} delay={100}>
                            <p className="text-black/70 text-base md:text-lg leading-relaxed">
                                Connect the most talented, overlooked engineers in the world with companies building category-defining products — without the overhead of a traditional agency.
                            </p>
                        </Animate>
                    </div>

                    <div className="flex-1 border-t-[4px] border-black divide-y-[4px] divide-black w-full">
                        {values.map((v, idx) => (
                            <Animate key={v.num} direction="up" delay={idx * 80} duration={700}>
                                <div className="py-6 flex gap-6 items-start">
                                    <span className="text-base font-ibmplexmonomedium text-[#0066ff] pt-0.5 shrink-0 w-8 font-black">{v.num}</span>
                                    <div>
                                        <h3 className="text-xl md:text-2xl font-dmsans font-black text-black mb-2">{v.title}</h3>
                                        <p className="text-black/80 text-base md:text-lg leading-relaxed">{v.description}</p>
                                    </div>
                                </div>
                            </Animate>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
