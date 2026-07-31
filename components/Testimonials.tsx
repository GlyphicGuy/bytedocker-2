"use client";

// Layout: 4-col grid
// Row 1–2: [card1 2×2] [card2 2×2]
// Row 3:   [card3 1×1] [card4 2×1] [card5 1×1]
const testimonials = [
    {
        id: 1,
        quote: "Bytedocker shipped high-impact engineers quickly and helped architect our long-term scaling strategy. They're simply the best; true partners every step of the way.",
        author: "Francesco Boccardo",
        role: "Head of Gen AI",
        company: "BV Tech",
        size: "large", // 2×2
    },
    {
        id: 2,
        quote: "The quality of talent we received was exceptional. In just one month, we integrated three senior developers who became foundational to our core product.",
        author: "Sarah Cheng",
        role: "CTO",
        company: "Factua Labs",
        size: "large", // 2×2 — fills top-right
    },
    {
        id: 3,
        quote: "Scaling our engineering team used to be a 3-month bottleneck. With Bytedocker, we moved from requirement to deployment in under 72 hours.",
        author: "Alex Rivera",
        role: "VP Engineering",
        company: "ScaleWorks",
        size: "small", // 1×1
    },
    {
        id: 4,
        quote: "I was skeptical about outsourcing senior engineering roles, but Bytedocker proved me completely wrong. Their vetting process is rigorous and the cultural alignment is spot-on.",
        author: "Meera Nair",
        role: "Co-Founder & CTO",
        company: "Kova AI",
        size: "medium", // 2×1
    },
    {
        id: 5,
        quote: "We've tried other talent platforms. Nothing compares to the caliber and speed Bytedocker delivers.",
        author: "Tom Kleiner",
        role: "Engineering Manager",
        company: "Finly Corp",
        size: "small", // 1×1
    },
];

// Card visual variants for visual differentiation
const cardVariants = [
    { bg: "bg-[#ffffff]", border: "border-[#0a0a0a]", quoteColor: "text-accent-orange", textColor: "text-foreground", tagBg: "bg-[#0a0a0a]", tagText: "text-[#ffffff]" },
    { bg: "bg-accent-orange", border: "border-[#0a0a0a]", quoteColor: "text-[#ffffff]", textColor: "text-[#0a0a0a]", tagBg: "bg-[#0a0a0a]", tagText: "text-[#ffffff]" },
    { bg: "bg-[#0a0a0a]", border: "border-[#0a0a0a]", quoteColor: "text-accent-orange", textColor: "text-[#f5f0e8]", tagBg: "bg-[#ffffff]", tagText: "text-[#0a0a0a]" },
    { bg: "bg-[#f0ede6]", border: "border-[#0a0a0a]", quoteColor: "text-accent-orange", textColor: "text-foreground", tagBg: "bg-accent-orange", tagText: "text-[#0a0a0a]" },
];

// Deterministic variant assignment by id
const getVariant = (id: number) => cardVariants[(id - 1) % cardVariants.length];

// Grid span classes per size
const sizeClasses: Record<string, string> = {
    large: "md:col-span-2 md:row-span-2",
    medium: "md:col-span-2 md:row-span-1",
    small: "md:col-span-1 md:row-span-1",
};

// Quote font size per size
const quoteSizes: Record<string, string> = {
    large: "text-xl md:text-2xl leading-snug",
    medium: "text-base md:text-lg leading-snug",
    small: "text-sm md:text-base leading-snug",
};

import Animate from "@/components/ui/Animate";

export default function Testimonials() {
    return (
        <section className="bg-transparent py-16 md:py-20 overflow-hidden">
            <div className="container mx-auto px-6 max-w-[1400px] w-full">

                {/* Header */}
                <Animate direction="up" duration={650} delay={0}>
                    <div className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                        <div className="space-y-4">
                            <span className="text-[10px] md:text-xs font-ibmplexmonomedium uppercase block text-accent-orange font-bold tracking-widest">
                                Testimonials ( 05 )
                            </span>
                            <h2 className="text-3xl md:text-5xl font-black text-foreground font-dmsans tracking-tight uppercase leading-none">
                                What Our<br className="md:hidden" />{" "}
                                <span className="md:inline">Partners Say</span>
                            </h2>
                        </div>

                    </div>
                </Animate>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-auto gap-4">
                    {testimonials.map((t, i) => {
                        const v = getVariant(t.id);
                        return (
                            <Animate
                                key={t.id}
                                direction="up"
                                duration={650}
                                delay={i * 80}
                                className={sizeClasses[t.size]}
                            >
                                <div
                                    className={`
                                        group relative flex flex-col justify-between
                                        h-full
                                        p-6 md:p-8
                                        border-[3px] ${v.border} ${v.bg}
                                        shadow-neo
                                        transition-transform duration-200
                                        hover:-translate-y-1 hover:shadow-neo-lg
                                    `}
                                >
                                    {/* Opening Quote Mark */}
                                    <span className={`absolute top-5 right-6 text-5xl font-serif leading-none opacity-10 select-none ${v.textColor}`}>
                                        &ldquo;
                                    </span>

                                    {/* Quote Text */}
                                    <p className={`font-dmsans font-medium relative z-10 ${quoteSizes[t.size]} ${v.textColor}`}>
                                        &ldquo;{t.quote}&rdquo;
                                    </p>

                                    {/* Author Footer */}
                                    <div className="flex items-end justify-between mt-4">
                                        <div className="flex flex-col gap-1">
                                            <span className={`text-[10px] font-ibmplexmonomedium uppercase tracking-widest font-bold ${v.textColor} opacity-60`}>
                                                {t.role}
                                            </span>
                                            <span className={`text-xs font-ibmplexmonomedium font-black uppercase tracking-wider ${v.textColor}`}>
                                                {t.author}
                                            </span>
                                        </div>
                                        <div className={`px-3 py-1 text-[9px] font-ibmplexmonomedium font-black uppercase tracking-widest border-[2px] ${v.border} ${v.tagBg} ${v.tagText} shrink-0`}>
                                            {t.company}
                                        </div>
                                    </div>
                                </div>
                            </Animate>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
