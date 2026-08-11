import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import FindJobsForm from "@/app/find-jobs/FindJobsForm";
import GlobalBackground from "@/components/GlobalBackground";
import Animate from "@/components/ui/Animate";
import Link from "next/link";

export const metadata = {
    title: "Find Jobs | Bytedocker Talent",
    description: "Apply to work with world-class startups and scaleups. Bytedocker connects vetted senior engineers with companies that value quality.",
};

const perks = [
    {
        num: "01",
        title: "Work with top-tier companies",
        description: "Every client we place developers with has gone through our company review. You only interview with companies worth your time.",
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
                <path d="M6 12h12" />
                <path d="M6 7h12" />
                <path d="M6 17h12" />
            </svg>
        )
    },
    {
        num: "02",
        title: "Full remote, always",
        description: "Every role in our network is remote-first. No office mandates, no commutes.",
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
            </svg>
        )
    },
    {
        num: "03",
        title: "No recruiter spam",
        description: "We only reach out when there's a genuine match. You'll never receive a role that doesn't fit your profile.",
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="m9 12 2 2 4-4" />
            </svg>
        )
    },
    {
        num: "04",
        title: "Human support throughout",
        description: "A real person guides you through the process from application to first day — not a chatbot.",
        icon: (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        )
    },
];

export default function FindJobsPage() {
    return (
        <div className="flex min-h-screen flex-col bg-background selection:bg-black selection:text-white relative">
            <GlobalBackground />
            <Navbar />
            <main className="grow pt-20 relative z-10">

                {/* Hero */}
                <section className="relative px-6 pt-32 pb-24 bg-transparent overflow-hidden min-h-[60vh] flex items-center">
                    <div className="container mx-auto max-w-[1400px] relative z-10 flex flex-col md:flex-row gap-16 items-center">

                        <div className="flex-1 max-w-2xl">
                            <Animate direction="up" duration={700} delay={100} threshold={0.05}>
                                <h1 className="text-6xl md:text-8xl font-black tracking-tight text-black leading-[0.98] mb-8 font-dmsans">
                                    Work you&apos;re <br />
                                    <span className="text-[#0066ff]">proud of.</span>
                                </h1>
                            </Animate>
                            <Animate direction="up" duration={700} delay={220} threshold={0.05}>
                                <p className="text-black/80 text-lg md:text-xl max-w-xl leading-relaxed font-dmsans mb-10">
                                    Join the top 1% of engineers in the Bytedocker network. Work remotely with world-class product companies that value quality.
                                </p>
                            </Animate>
                            <Animate direction="up" duration={700} delay={340} threshold={0.05}>
                                <a href="#apply">
                                    <button className="bg-black text-white font-black text-base px-8 py-4 uppercase tracking-widest border-[4px] border-black shadow-[6px_6px_0_#000] hover:translate-x-1 hover:translate-y-1 hover:shadow-none active:translate-x-1.5 active:translate-y-1.5 transition-all duration-150 font-ibmplexmonomedium cursor-pointer">
                                        Apply to join
                                    </button>
                                </a>
                            </Animate>
                        </div>

                        <Animate direction="up" duration={700} delay={260} threshold={0.05} className="hidden md:flex w-full md:w-[480px] shrink-0 items-center justify-center">
                            <div className="bg-white border-[4px] border-black shadow-[10px_10px_0_#000] p-6 rotate-1 hover:rotate-0 transition-transform duration-200">
                                <Image
                                    src="/undraw_job-hunt_5umi.svg"
                                    alt="Find Jobs Illustration"
                                    width={480}
                                    height={400}
                                    className="w-full h-auto"
                                    priority
                                />
                            </div>
                        </Animate>

                    </div>
                </section>

                {/* Why join */}
                <section className="bg-transparent py-28 px-6 font-dmsans">
                    <div className="container mx-auto max-w-[1200px]">
                        <Animate direction="up" duration={700} delay={0}>
                            <h2 className="text-5xl md:text-6xl xl:text-7xl font-dmsans font-black text-black mb-4 tracking-tight text-center">Why join the network</h2>
                        </Animate>
                        <Animate direction="up" duration={700} delay={100}>
                            <p className="text-black/70 text-lg mb-20 max-w-lg mx-auto text-center">What sets working through Bytedocker apart from applying directly or through traditional agencies.</p>
                        </Animate>

                        {/* Staggered layout with left-aligned card content and generous breathing room */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 max-w-5xl mx-auto items-start pb-12">
                            {perks.map((p, idx) => (
                                <Animate
                                    key={p.num}
                                    direction="up"
                                    delay={idx * 120}
                                    duration={700}
                                    distance={36}
                                    className={`w-full h-full ${idx % 2 === 1 ? "md:translate-y-12" : ""}`}
                                >
                                    <div className="border-[4px] border-black bg-[#B6C9E9] p-8 md:p-10 flex flex-col justify-between shadow-[8px_8px_0_#000] hover:translate-x-1.5 hover:translate-y-1.5 hover:shadow-[2px_2px_0_#000] transition-all duration-150 h-full group cursor-pointer relative overflow-hidden">
                                        
                                        {/* Background watermark number */}
                                        <span className="absolute -right-2 -bottom-4 text-7xl md:text-8xl font-black font-ibmplexmonomedium text-black/10 select-none pointer-events-none group-hover:scale-110 group-hover:text-black/15 transition-all duration-200">
                                            {p.num}
                                        </span>

                                        <div>
                                            {/* Left-aligned Icon */}
                                            <div className="w-14 h-14 bg-black text-white flex items-center justify-center border-[3px] border-black shadow-[4px_4px_0_#000] group-hover:bg-[#0066ff] transition-colors duration-200 mb-8 shrink-0">
                                                {p.icon}
                                            </div>

                                            {/* Title & Description */}
                                            <h3 className="text-2xl md:text-3xl font-dmsans font-black text-black mb-3 leading-snug">
                                                {p.title}
                                            </h3>
                                            <p className="text-black/80 text-base md:text-lg leading-relaxed font-dmsans">
                                                {p.description}
                                            </p>
                                        </div>
                                    </div>
                                </Animate>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Application form */}
                <section id="apply" className="bg-transparent py-24 px-6 font-dmsans">
                    <div className="container mx-auto max-w-[1200px]">
                        <Animate direction="up" duration={700} delay={0}>
                            <h2 className="text-5xl md:text-6xl xl:text-7xl font-dmsans font-black text-black mb-4 tracking-tight text-center">Apply to join</h2>
                        </Animate>
                        <Animate direction="up" duration={700} delay={100}>
                            <p className="text-black/70 text-lg mb-16 max-w-lg mx-auto text-center">Tell us about yourself. If your profile looks like a fit, we&apos;ll invite you to the vetting process.</p>
                        </Animate>
                        <Animate direction="up" duration={700} delay={200}>
                            <FindJobsForm />
                        </Animate>
                    </div>
                </section>

                {/* Dark CTA */}
                <section className="bg-black text-white py-24 px-6 font-dmsans">
                    <div className="container mx-auto max-w-[1200px]">
                        <Animate direction="up" duration={700} delay={0}>
                            <div className="border-[4px] border-white p-12 md:p-16 flex flex-col md:flex-row items-start justify-between gap-12 shadow-[8px_8px_0_#fff]">
                                <div className="max-w-xl">
                                    <p className="text-sm font-ibmplexmonomedium text-white uppercase tracking-widest mb-6">Top 1% only</p>
                                    <h2 className="text-4xl md:text-5xl font-dmsans font-black mb-6 leading-[1.1] tracking-tight">
                                        Our bar is high for a reason.
                                    </h2>
                                    <p className="text-white/70 text-lg leading-relaxed mb-10">
                                        We only place developers we&apos;d hire ourselves. If you meet that bar, you&apos;ll have access to the best remote opportunities available.
                                    </p>
                                    <Link href="/how-we-vet-developers">
                                        <button className="bg-white text-black font-black text-base px-7 py-3.5 uppercase tracking-widest border-[4px] border-white shadow-[6px_6px_0_#fff] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all duration-150 font-ibmplexmonomedium cursor-pointer">
                                            Learn about our vetting process
                                        </button>
                                    </Link>
                                </div>
                                <div className="w-full md:w-[240px] shrink-0 border-[4px] border-white p-6 flex flex-col gap-4 shadow-[6px_6px_0_#fff]">
                                    <p className="text-xs font-ibmplexmonomedium text-white uppercase tracking-widest">What we test</p>
                                    <div className="border-t-[4px] border-white pt-4 divide-y-[4px] divide-white">
                                        {[["English", "Proficiency assessment"], ["Code", "Offline task + live review"], ["Soft skills", "Video interview"]].map(([v, l], i) => (
                                            <div key={i} className="py-3">
                                                <p className="text-sm font-black text-white">{v}</p>
                                                <p className="text-xs text-white/70 mt-0.5">{l}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Animate>
                    </div>
                </section>

            </main>
            <Footer />
        </div>
    );
}
