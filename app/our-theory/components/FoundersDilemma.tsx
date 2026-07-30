export default function FoundersDilemma() {
    const problems = [
        {
            icon: "problem",
            problem: "Chasing the same bugs twice",
            impact: "Technical debt compounds. Every sprint feels like firefighting.",
        },
        {
            icon: "problem",
            problem: "Acting as 'Chief Debugging Officer'",
            impact: "Your strategic vision takes a back seat to yesterday's production issues.",
        },
        {
            icon: "problem",
            problem: "Preventable hotfixes steal roadmap time",
            impact: "Each hour spent on avoidable failures is an hour stolen from scaling strategy.",
        },
    ];

    const solutions = [
        {
            icon: "success",
            title: "Anticipate Bottlenecks",
            description: "Engineers who think systemically, catching architectural weaknesses before they become bugs.",
        },
        {
            icon: "success",
            title: "Prioritize Clean Code",
            description: "Developers who build for long-term maintainability, not quick fixes that create tomorrow's crises.",
        },
        {
            icon: "success",
            title: "Scale by Design",
            description: "Infrastructure and code built to handle growth, not collapse under unexpected traffic.",
        },
    ];

    const ProblemIcon = () => (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="14" cy="14" r="12" stroke="#0a0a0a" strokeWidth="2" />
            <circle cx="14" cy="14" r="8" fill="var(--accent-orange)" />
        </svg>
    );

    const SuccessIcon = () => (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="14" cy="14" r="12" stroke="#0a0a0a" strokeWidth="2" fill="var(--accent-orange)" />
            <path d="M8 14L12 18L20 10" stroke="#0a0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );

    return (
        <section className="bg-background py-20 px-6 font-dmsans">
            <div className="container mx-auto max-w-[1200px]">
                <div className="mb-16">
                    <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4 tracking-tight uppercase">
                        The Founder's Dilemma
                    </h2>
                    <p className="text-muted-foreground text-lg max-w-2xl font-dmsans">
                        Firefighting vs. Founding. If you're still debugging preventable issues, you have a talent problem, not a tech problem.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                    {/* The Problem */}
                    <div>
                        <h3 className="text-2xl font-black text-foreground mb-6 uppercase font-dmsans">
                            <span className="text-accent-orange">The Problem</span>
                        </h3>
                        <div className="space-y-4">
                            {problems.map((item, index) => (
                                <div key={index} className="border-[3px] border-[#0a0a0a] bg-[#ffffff] shadow-neo p-6">
                                    <div className="flex gap-4">
                                        <div className="flex-shrink-0">
                                            <ProblemIcon />
                                        </div>
                                        <div>
                                            <p className="font-black text-foreground mb-2 font-dmsans">
                                                {item.problem}
                                            </p>
                                            <p className="text-muted-foreground text-sm font-dmsans">
                                                {item.impact}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* The Solution */}
                    <div>
                        <h3 className="text-2xl font-black text-foreground mb-6 uppercase font-dmsans">
                            Our <span className="text-accent-orange">Solution</span>
                        </h3>
                        <div className="space-y-4">
                            {solutions.map((item, index) => (
                                <div key={index} className="border-[3px] border-[#0a0a0a] bg-[#ffffff] shadow-neo p-6 hover:shadow-neo-lg transition-shadow">
                                    <div className="flex gap-4 items-start">
                                        <div className="flex-shrink-0 mt-0.5">
                                            <SuccessIcon />
                                        </div>
                                        <div>
                                            <p className="font-black text-foreground mb-2 font-dmsans">
                                                {item.title}
                                            </p>
                                            <p className="text-muted-foreground text-sm font-dmsans">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="border-[3px] border-accent-orange bg-accent-orange/5 shadow-neo p-8 text-center">
                    <p className="text-foreground text-lg font-black font-dmsans leading-relaxed">
                        We shift the burden of resilience from the founder to the engineer.
                    </p>
                </div>
            </div>
        </section>
    );
}
