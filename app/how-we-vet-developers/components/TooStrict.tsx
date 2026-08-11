import Animate from "@/components/ui/Animate";

const items = [
    {
        num: "01",
        title: "We struggle to find developers",
        description: "Because our bar is so high, we manually review hundreds of CVs out of our network to find a single perfect match.",
    },
    {
        num: "02",
        title: "We are impossible to please",
        description: "Yes, we ask tough questions. We probe deep into a candidate's background and reject those who are consistently superficial.",
    },
    {
        num: "03",
        title: "We only want the crème de la crème",
        description: "Our clients trust us to deliver exceptional seniors. We can't compromise early in the pipeline — it costs too much to correct later.",
    },
    {
        num: "04",
        title: "Nothing of the above is true...",
        description: "Except it actually is. The hiring process is tough so that managing the developer is a breeze for our clients.",
    },
];

export default function TooStrict() {
    return (
        <section className="bg-transparent pt-28 pb-10 px-6 font-dmsans">
            <div className="container mx-auto max-w-[1200px]">
                <div className="flex flex-col lg:flex-row gap-16 items-start">

                    <div className="lg:w-[400px] shrink-0">
                        <Animate direction="up" duration={700} delay={0}>
                            <h2 className="text-5xl md:text-6xl font-dmsans font-black text-black mb-6 tracking-tight leading-tight">
                                Too strict, too good to be true?
                            </h2>
                        </Animate>
                        <Animate direction="up" duration={700} delay={100}>
                            <p className="text-black/70 text-lg leading-relaxed">
                                It&apos;s a common concern. But rigorous screening is exactly what makes our developers reliable.
                            </p>
                        </Animate>
                    </div>

                    <div className="flex-1 border-t-[4px] border-black divide-y-[4px] divide-black">
                        {items.map((item, idx) => (
                            <Animate key={item.num} direction="up" delay={idx * 80} duration={700}>
                                <div className="py-8 flex gap-8 items-start">
                                    <span className="text-sm font-ibmplexmonomedium text-[#0066ff] pt-0.5 shrink-0 w-8 font-black">{item.num}</span>
                                    <div>
                                        <h3 className="text-lg font-dmsans font-black text-black mb-2">{item.title}</h3>
                                        <p className="text-black/70 text-sm leading-relaxed">{item.description}</p>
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
