import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Script from "next/script";

import HireOptionsTabs from "@/app/hire/HireOptionsTabs";
import Link from "next/link";
import GlobalBackground from "@/components/GlobalBackground";
import Animate from "@/components/ui/Animate";
import Comparisons from "@/components/Comparisons";

export const metadata = {
    title: "Hire a Developer | Bytedocker Talent",
    description: "Submit your hiring brief and get matched with a pre-vetted senior developer within 18 hours.",
};

const steps = [
    { num: "01", title: "Submit your brief", description: "Tell us your role, stack, and team context. Takes under 5 minutes." },
    { num: "02", title: "Receive matched CVs", description: "We send you pre-vetted candidates within 18 hours — no noise, no volume plays." },
    { num: "03", title: "Interview & decide", description: "One conversation to confirm fit. Technical vetting is already done." },
    { num: "04", title: "Onboard and ship", description: "Your new engineer is ready to contribute from day one." },
];

const stackOptions = [
    // Frontend & Mobile
    "React / Next.js", "Vue / Nuxt", "Svelte", "TypeScript", "React Native", "Flutter",
    // Backend & Languages
    "Node.js", "Python / FastAPI", "Go", "Rust", "Ruby on Rails", "Java",
    // Web3 & Crypto
    "Solidity / EVM", "Rust / Solana", "Smart Contracts", "Web3.js / Ethers", "DeFi Protocol Dev",
    // DevOps & Cloud
    "Kubernetes / Docker", "Terraform / IaC", "AWS / GCP / Azure", "CI/CD Pipelines", "MLOps / AI Infra",
    // Databases & Data
    "PostgreSQL / MySQL", "MongoDB / Redis", "GraphQL / REST APIs"
];

export default function HireNowPage() {
    return (
        <div className="flex min-h-screen flex-col bg-background selection:bg-black selection:text-white relative">
            <GlobalBackground />
            <Navbar />
            <main className="grow pt-20 relative z-10">

                {/* Hero */}
                <section className="relative px-6 pt-32 pb-24 bg-transparent overflow-hidden min-h-[60vh] flex items-center">
                    <div className="container mx-auto max-w-[1400px] relative z-10 flex flex-col md:flex-row gap-16 items-center">
                        <div className="flex-1 max-w-2xl">
                            <h1 className="text-6xl md:text-8xl font-black tracking-tight text-black leading-[0.98] mb-8 font-dmsans">
                                Find your next <br />
                                <span className="text-[#0066ff]">great engineer.</span>
                            </h1>
                            <p className="text-black/80 text-lg md:text-xl max-w-xl leading-relaxed font-dmsans mb-10">
                                Submit a brief. Get a pre-vetted CV in 18 hours. No agencies, no volume plays, no wasted time.
                            </p>
                        </div>

                        <div className="hidden md:flex w-full md:w-[480px] shrink-0 items-center justify-center">
                            <div className="bg-white border-[4px] border-black shadow-[10px_10px_0_#000] p-6 rotate-1">
                                <Image
                                    src="/undraw_agreement_ftet.svg"
                                    alt="Hire a Developer"
                                    width={480}
                                    height={400}
                                    className="w-full h-auto"
                                    priority
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* How it works */}
                <section className="bg-transparent py-24 px-6 font-dmsans">
                    <div className="container mx-auto max-w-[1200px]">
                        <h2 className="text-5xl md:text-6xl xl:text-7xl font-dmsans font-black text-black mb-4 tracking-tight text-center">How it works</h2>
                        <p className="text-black/70 text-lg mb-16 max-w-lg mx-auto text-center">From brief to first commit — here&apos;s what to expect.</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                            {steps.map((s, idx) => (
                                <Animate
                                    key={s.num}
                                    direction="left"
                                    delay={idx * 120}
                                    duration={700}
                                    distance={36}
                                    className="w-full h-full"
                                >
                                    <div className="border-[4px] border-black bg-[#B6C9E9] p-8 flex flex-col gap-5 shadow-[6px_6px_0_#000] h-full">
                                        <span className="text-sm font-ibmplexmonomedium text-black">
                                            {(idx + 1).toString().padStart(2, "0")}
                                        </span>
                                        <div>
                                            <h3 className="text-lg font-dmsans font-black text-black mb-2">{s.title}</h3>
                                            <p className="text-black/70 text-sm leading-relaxed">{s.description}</p>
                                        </div>
                                    </div>
                                </Animate>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Stack tags */}
                <section className="bg-transparent py-24 px-6 font-dmsans">
                    <div className="container mx-auto max-w-[1200px]">
                        <h2 className="text-5xl md:text-6xl xl:text-7xl font-dmsans font-black text-black mb-12 tracking-tight text-center">
                            Popular stacks we cover
                        </h2>

                        <div className="flex flex-wrap gap-3 justify-center max-w-4xl mx-auto mb-12">
                            {stackOptions.map((stack, idx) => (
                                <Animate
                                    key={stack}
                                    direction="up"
                                    delay={idx * 30}
                                    duration={500}
                                    distance={15}
                                >
                                    <span className="inline-block text-sm font-ibmplexmonomedium text-black border-[3px] border-black bg-[#B6C9E9] px-4 py-2 shadow-[4px_4px_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#000] transition-all cursor-default select-none">
                                        {stack}
                                    </span>
                                </Animate>
                            ))}
                        </div>

                        <p className="text-black/70 text-lg leading-relaxed text-center max-w-xl mx-auto">
                            We have pre-vetted engineers across all major technologies. Don&apos;t see yours? Mention it in your brief.
                        </p>
                    </div>
                </section>

                <Comparisons />

                {/* Brief + Calendly */}
                <section id="brief" className="bg-transparent py-24 px-6 font-dmsans">
                    {/* Calendly CSS */}
                    <link href="https://assets.calendly.com/assets/external/widget.css" rel="stylesheet" />

                    <div className="container mx-auto max-w-[1400px]">

                        {/* Section header */}
                        <div className="text-center mb-20">
                            <h2 className="text-5xl md:text-6xl xl:text-7xl font-dmsans font-black text-black mb-4 tracking-tight">
                                Let&apos;s get started
                            </h2>
                            <p className="text-black/70 text-lg max-w-xl mx-auto">
                                Submit a brief for us to match you — or book a quick call to talk through your requirements first.
                            </p>
                        </div>

                        <HireOptionsTabs />

                    </div>

                    {/* Calendly script */}
                    <Script
                        src="https://assets.calendly.com/assets/external/widget.js"
                        strategy="lazyOnload"
                    />
                </section>



            </main>
            <Footer />
        </div>
    );
}
