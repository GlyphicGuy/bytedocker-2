"use client";

import Animate from "@/components/ui/Animate";

export default function ProjectShowcase() {
    const projects = [
        {
            title: "Tech Lead for AI-driven business platform",
            tags: ["React", "Python", "OpenAI", "AWS"],
            description: "Scale a Series A stealth startup building a next-gen business intelligence engine. Looking for a high-ownership lead.",
            stats: {
                duration: "12+ Months",
                type: "Full-Time",
                involvement: "40h/week"
            }
        },
        {
            title: "Frontend Architect for Fintech MVP",
            tags: ["Next.js", "Typescript", "Tailwind", "Stripe"],
            description: "Build the foundational UI architecture for a cross-border payment solution targeting European markets.",
            stats: {
                duration: "3-6 Months",
                type: "Contract",
                involvement: "30h/week"
            }
        },
        {
            title: "Mobile Engineer (React Native) for Social App",
            tags: ["React Native", "Firebase", "Redux", "GC"],
            description: "Lead the mobile development for a high-growth social networking platform in the lifestyle space.",
            stats: {
                duration: "9+ Months",
                type: "Full-Time",
                involvement: "40h/week"
            }
        }
    ];

    return (
        <section className="py-24 bg-transparent relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-[1400px]">
                <Animate direction="up" duration={700} delay={0}>
                    <div className="flex flex-col md:flex-row justify-between items-end gap-12 mb-20 pb-12 border-b-[3px] border-[#0a0a0a]">
                        <div className="max-w-2xl">
                            <span className="text-[10px] font-ibmplexmonomedium uppercase tracking-[0.3em] text-accent-orange mb-4 block">Social Proof</span>
                            <h2 className="text-4xl md:text-6xl font-black text-foreground font-dmsans uppercase">
                                Projects won by <br /> your fellas lately
                            </h2>
                        </div>
                        <div className="flex items-center gap-3 py-2 px-5 bg-[#ffffff] rounded-none border-[3px] border-[#0a0a0a] shadow-neo">
                            <span className="w-2.5 h-2.5 rounded-full bg-accent-orange animate-pulse"></span>
                            <span className="text-[11px] font-black uppercase tracking-widest text-foreground font-ibmplexmonomedium">120+ Devs Active</span>
                        </div>
                    </div>
                </Animate>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {projects.map((project, idx) => (
                        <Animate key={idx} direction="up" duration={700} delay={idx * 120} className="h-full">
                            <div className="bg-[#ffffff] rounded-none p-8 border-[3px] border-[#0a0a0a] group shadow-neo hover:shadow-neo-lg transition-all flex flex-col justify-between h-full">
                                <div className="space-y-6">
                                    <div className="flex flex-wrap gap-2">
                                        {project.tags.map(tag => (
                                            <span key={tag} className="px-3 py-1 bg-background border-[2px] border-[#0a0a0a] rounded-none text-[10px] font-ibmplexmonomedium uppercase tracking-tighter text-foreground">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <h3 className="text-xl md:text-2xl font-black text-foreground font-dmsans group-hover:text-accent-orange transition-colors uppercase leading-snug">
                                        {project.title}
                                    </h3>
                                    <p className="text-muted-foreground text-sm font-dmsans leading-relaxed">
                                        {project.description}
                                    </p>
                                </div>

                                <div className="flex flex-wrap justify-between gap-4 pt-6 mt-6 border-t-[2px] border-[#0a0a0a]/20">
                                    {[
                                        { label: "Duration", val: project.stats.duration },
                                        { label: "Type", val: project.stats.type },
                                        { label: "Involvement", val: project.stats.involvement }
                                    ].map(s => (
                                        <div key={s.label} className="space-y-1">
                                            <p className="text-[9px] font-ibmplexmonomedium uppercase tracking-widest text-muted-foreground">{s.label}</p>
                                            <p className="text-xs font-black text-foreground uppercase">{s.val}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </Animate>
                    ))}
                </div>
            </div>
        </section>
    );
}
