import Image from "next/image";
import Animate from "@/components/ui/Animate";

const vettingStandards = [
    {
        num: "01",
        title: "Proven commercial experience",
        desc: "Not on paper — real-world experience with the required stack. Our developers solve realistic problems on a technical interview to prove it.",
    },
    {
        num: "02",
        title: "Fluent English & effective communication",
        desc: "No rehearsed speeches. We test communication from casual small talk to complex collaboration scenarios. Our developers are a pleasure to work with.",
    },
    {
        num: "03",
        title: "Self-management & responsibility",
        desc: "Non-responsive or chronically late candidates are eliminated immediately. Our two-week screening involves constant interactions — no second chances for those who can't honour commitments.",
    },
];

export default function TopVettedDevelopers() {
    return (
        <section className="bg-transparent py-28 px-6 font-dmsans">
            <div className="container mx-auto max-w-[1200px]">

                {/* Header & Image Row */}
                <div className="flex flex-col lg:flex-row items-center lg:items-start gap-16 mb-16">
                    <div className="flex-1 max-w-2xl">
                        <Animate direction="up" duration={700} delay={0}>
                            <p className="text-sm font-ibmplexmonomedium text-black uppercase tracking-widest mb-6">
                                Vetting standard
                            </p>
                        </Animate>

                        <Animate direction="up" duration={700} delay={100}>
                            <h2 className="text-5xl md:text-6xl xl:text-7xl font-dmsans font-black text-black mb-6 leading-[1.0] tracking-tight">
                                When we say &ldquo;top vetted developers&rdquo;, we mean it
                            </h2>
                        </Animate>

                        <Animate direction="up" duration={700} delay={200}>
                            <div className="space-y-5 text-black/70 leading-relaxed text-lg">
                                <p>Since 2022, after screening thousands of candidates, we&apos;ve found how to filter for developers who can get things done without babysitting.</p>
                                <p>We don&apos;t trust online tests, AI, and auto-screening software. Call it old-fashioned, but those are people of flesh and blood making your next hire happen fast and easily.</p>
                                <p className="text-black font-black">How do we identify a good candidate?</p>
                            </div>
                        </Animate>
                    </div>

                    <Animate direction="up" duration={700} delay={260} className="hidden lg:flex w-full lg:w-[450px] shrink-0 items-center justify-center">
                        <div className="bg-white border-[4px] border-black shadow-[10px_10px_0_#000] p-6 -rotate-1 hover:rotate-0 transition-transform duration-200 w-full aspect-[4/3] flex items-center justify-center overflow-hidden">
                            <Image src="/illustrations/top-vetted-neo.svg" alt="Top vetted checklist graphic" width={300} height={300} className="w-full h-full object-contain" />
                        </div>
                    </Animate>
                </div>

                {/* Split Feature Boxes — Left / Right / Left Staggered Layout */}
                <div className="flex flex-col gap-8 md:gap-10 max-w-5xl mx-auto">
                    {vettingStandards.map((item, idx) => (
                        <Animate
                            key={item.num}
                            direction="up"
                            delay={idx * 120}
                            duration={700}
                            className={`w-full md:w-[82%] ${idx % 2 === 1 ? "md:ml-auto" : "md:mr-auto"}`}
                        >
                            <div className="border-[4px] border-black bg-white p-8 md:p-10 shadow-[8px_8px_0_#000] hover:translate-x-1.5 hover:translate-y-1.5 hover:shadow-[2px_2px_0_#000] transition-all duration-150 relative overflow-hidden group cursor-pointer border-l-[8px] border-l-[#0066ff]">
                                <span className="absolute -right-2 -bottom-4 text-7xl md:text-8xl font-black font-ibmplexmonomedium text-black/10 select-none pointer-events-none group-hover:scale-110 group-hover:text-black/15 transition-all duration-200">
                                    {item.num}
                                </span>
                                <div className="flex gap-6 items-start relative z-10">
                                    <span className="text-xs font-ibmplexmonomedium text-white bg-black border-[2px] border-black px-2.5 py-1 shrink-0 font-black">
                                        {item.num}
                                    </span>
                                    <div>
                                        <h3 className="text-2xl font-dmsans font-black text-black mb-3">{item.title}</h3>
                                        <p className="text-black/70 text-base md:text-lg leading-relaxed">{item.desc}</p>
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
