export default function HowWeApplyIt() {
    const assessments = [
        {
            number: "01",
            title: "Defensive Logic Assessment",
            subtitle: "Technical Mastery Under Fire",
            description: "We test for the ability to handle complex, even 'junk' code and refactor it into modular, DRY, and scalable solutions. This isn't about algorithm speed; it's about architectural thinking.",
            details: [
                "Code refactoring challenges",
                "Architectural pattern recognition",
                "Scalability design decisions",
                "Technical debt awareness",
            ],
        },
        {
            number: "02",
            title: "The CrisisX Simulation",
            subtitle: "Resilience Under Pressure",
            description: "Resilience isn't just about code; it's about composure. Our proprietary simulation tests how engineers react during high-stakes failures, grading crisis management and logical problem-solving abilities.",
            details: [
                "Real-time production issue handling",
                "Decision-making under uncertainty",
                "Team communication during chaos",
                "Recovery and mitigation planning",
            ],
        },
        {
            number: "03",
            title: "Stakeholder Translation",
            subtitle: "Bridge Between Code & Business",
            description: "A true partner must bridge the gap between complex technical issues and actionable business decisions. We vet for the ability to explain technical problems in ways that lead to strategic insights, not jargon.",
            details: [
                "Plain-language problem explanation",
                "Business impact communication",
                "Roadmap alignment thinking",
                "Non-technical stakeholder clarity",
            ],
        },
    ];

    return (
        <section className="bg-background py-20 px-6 font-dmsans">
            <div className="container mx-auto max-w-[1200px]">
                <div className="mb-16">
                    <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4 tracking-tight uppercase">
                        How We Implement the Theory
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl font-dmsans">
                        We don't just hire developers. We deploy <span className="font-black text-foreground">Poka-Yoke Engineers</span> through a rigorous, multi-stage assessment.
                    </p>
                </div>

                <div className="space-y-8">
                    {assessments.map((assessment, index) => (
                        <div
                            key={index}
                            className="border-[3px] border-[#0a0a0a] bg-[#ffffff] shadow-neo hover:shadow-neo-lg transition-shadow overflow-hidden"
                        >
                            <div className="flex flex-col md:flex-row">
                                {/* Number on left */}
                                <div className="bg-accent-orange border-r-[3px] border-b-[3px] md:border-b-0 border-[#0a0a0a] px-8 py-8 md:px-12 md:py-12 flex items-center justify-center flex-shrink-0">
                                    <span className="text-6xl font-black text-foreground font-dmsans">
                                        {assessment.number}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="p-8 md:p-10 flex-1">
                                    <h3 className="text-2xl md:text-3xl font-black text-foreground mb-2 font-dmsans">
                                        {assessment.title}
                                    </h3>
                                    <p className="text-accent-orange font-ibmplexmonomedium text-xs uppercase tracking-widest font-black mb-4">
                                        {assessment.subtitle}
                                    </p>
                                    <p className="text-muted-foreground leading-relaxed mb-6 font-dmsans">
                                        {assessment.description}
                                    </p>

                                    {/* Details Grid */}
                                    <div className="grid grid-cols-2 gap-3">
                                        {assessment.details.map((detail, i) => (
                                            <div key={i} className="flex items-start gap-2">
                                                <span className="text-accent-orange font-black flex-shrink-0">→</span>
                                                <p className="text-sm text-muted-foreground font-dmsans">{detail}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
