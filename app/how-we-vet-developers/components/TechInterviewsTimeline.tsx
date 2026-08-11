import Link from "next/link";
import Animate from "@/components/ui/Animate";

const steps = [
    {
        num: "01",
        title: "English test",
        description: "To avoid painful and counterproductive miscommunications.",
    },
    {
        num: "02",
        title: "Programming task",
        description: "We emulate real-life problems the developer will face every day — not whiteboard exercises. This happens offline.",
    },
    {
        num: "03",
        title: "Live coding with a Senior Dev",
        description: "A senior developer reviews and questions the code and architectural decisions. We also throw in a live coding task to observe how the candidate reasons and troubleshoots.",
    },
    {
        num: "04",
        title: "Video & face-to-face screening",
        description: "To verify communication skills, reliability, and overall adequacy of the candidate. We never settle for just messages.",
    },
    {
        num: "05",
        title: "Final verification",
        description: "Once the candidate has passed the entire process, we meet to share feedback and discuss start dates.",
    },
];

export default function TechInterviewsTimeline() {
    return (
        <section className="bg-black py-28 px-6 font-dmsans text-white">
            <div className="container mx-auto max-w-[1200px]">
                <div className="flex flex-col lg:flex-row-reverse gap-16 lg:gap-20 items-start justify-between">
                    
                    {/* Right column: Heading, subtext, and CTA */}
                    <div className="lg:w-[480px] shrink-0 lg:sticky lg:top-32">
                        <Animate direction="up" duration={700} delay={0}>
                            <h2 className="text-5xl md:text-6xl xl:text-7xl font-dmsans font-black mb-6 tracking-tight">
                                Tech interviews designed to spot the right talent
                            </h2>
                        </Animate>
                        <Animate direction="up" duration={700} delay={100}>
                            <p className="text-white/70 text-lg mb-10 leading-relaxed">
                                Every interview consists of several specific stages supervised by a relevant technical team lead.
                            </p>
                        </Animate>
                        <Animate direction="up" duration={700} delay={200}>
                            <Link href="/hire">
                                <button className="bg-white text-black font-black text-base px-8 py-4 uppercase tracking-widest border-[4px] border-white shadow-[6px_6px_0_#fff] hover:translate-x-1 hover:translate-y-1 hover:shadow-none active:translate-x-1.5 active:translate-y-1.5 transition-all duration-150 font-ibmplexmonomedium cursor-pointer">
                                    Hire vetted developer
                                </button>
                            </Link>
                        </Animate>
                    </div>

                    {/* Left column: Stages list */}
                    <div className="flex-1 w-full max-w-2xl border-t-[4px] border-white divide-y-[4px] divide-white">
                        {steps.map((step, idx) => (
                            <Animate key={step.num} direction="up" delay={idx * 80} duration={700}>
                                <div className="py-8 flex gap-8 items-start">
                                    <span className="text-sm font-ibmplexmonomedium text-[#0066ff] pt-0.5 shrink-0 w-8 font-black">{step.num}</span>
                                    <div>
                                        <h3 className="text-xl font-dmsans font-black text-white mb-2">{step.title}</h3>
                                        <p className="text-white/70 leading-relaxed text-base">{step.description}</p>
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
