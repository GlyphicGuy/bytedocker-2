"use client";

export default function CalendlyPanel() {
    const openScheduler = () => {
        if (typeof window !== "undefined" && (window as any).Calendly) {
            (window as any).Calendly.showPopupWidget("https://calendly.com/elbroody3-14/20min");
        }
    };

    return (
        <div className="border-[4px] border-black bg-[#B6C9E9] p-8 md:p-16 flex flex-col items-center justify-center text-center gap-10 shadow-[8px_8px_0_#000] min-h-[530px] w-full">
            <div className="w-20 h-20 bg-black flex items-center justify-center border-[3px] border-black shadow-[6px_6px_0_#000] shrink-0">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
            </div>
            <div className="space-y-4">
                <h3 className="text-4xl md:text-5xl font-black font-dmsans text-black leading-tight tracking-tight">
                    20-Min Discovery Session
                </h3>
                <p className="text-black/80 font-dmsans text-lg md:text-xl leading-relaxed max-w-xl mx-auto">
                    Let&apos;s map out your remote engineering requirements, answer your questions, and find the perfect match for your team.
                </p>
            </div>
            <button
                onClick={openScheduler}
                className="px-8 py-4 bg-[#0066ff] text-white font-black text-sm md:text-base uppercase tracking-widest border-[4px] border-black shadow-[6px_6px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0_#000] transition-all font-ibmplexmonomedium cursor-pointer"
            >
                Schedule a call →
            </button>
        </div>
    );
}
