import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlobalBackground from "@/components/GlobalBackground";
import Animate from "@/components/ui/Animate";
import Link from "next/link";

export const metadata = {
    title: "Services | Bytedocker Talent",
    description: "Hire pre-vetted, senior engineers by role or skill. From full-stack to AI, we match you with elite remote talent in 48 hours.",
};

const roleServices = [
    {
        id: "01",
        title: "Full-stack Developers",
        slug: "full-stack-developers",
        tags: ["React", "Node.js", "Next.js"],
        description: "End-to-end engineers who own the product from DB schema to pixel-perfect UI.",
    },
    {
        id: "02",
        title: "Front-end Developers",
        slug: "front-end-developers",
        tags: ["React", "Vue", "TypeScript"],
        description: "UI specialists who craft blazing-fast, pixel-perfect, accessible interfaces.",
    },
    {
        id: "03",
        title: "Back-end Developers",
        slug: "back-end-developers",
        tags: ["Node.js", "Go", "Python"],
        description: "Systems engineers who build robust APIs and high-throughput server architectures.",
    },
    {
        id: "04",
        title: "Mobile Developers",
        slug: "mobile-developers",
        tags: ["React Native", "iOS", "Android"],
        description: "Cross-platform specialists delivering native-quality mobile experiences.",
    },
    {
        id: "05",
        title: "DevOps Engineers",
        slug: "devops",
        tags: ["AWS", "Kubernetes", "CI/CD"],
        description: "Infrastructure engineers who automate, scale, and secure your pipeline.",
    },
    {
        id: "06",
        title: "Cloud Engineers",
        slug: "cloud-engineers",
        tags: ["AWS", "GCP", "Azure"],
        description: "Cloud architects who design resilient, cost-optimized cloud infrastructure.",
    },
    {
        id: "07",
        title: "AI Engineers",
        slug: "ai-engineers",
        tags: ["LLMs", "RAG", "Fine-tuning"],
        description: "Engineers building production AI systems — from data pipelines to LLM deployment.",
    },
    {
        id: "08",
        title: "Machine Learning Engineers",
        slug: "machine-learning-engineers",
        tags: ["PyTorch", "TF", "MLOps"],
        description: "ML engineers who train, evaluate, and ship reliable models to production.",
    },
    {
        id: "09",
        title: "Data Scientists",
        slug: "data-scientists",
        tags: ["Python", "Statistics", "BI"],
        description: "Analysts who transform raw data into strategic business intelligence.",
    },
    {
        id: "10",
        title: "Data Engineers",
        slug: "data-engineers",
        tags: ["Spark", "dbt", "Kafka"],
        description: "Pipeline builders who ensure clean, reliable data flows across every system.",
    },
    {
        id: "11",
        title: "Data Analysts",
        slug: "data-analysts",
        tags: ["SQL", "Tableau", "Python"],
        description: "Insight generators who turn queries into compelling, actionable narratives.",
    },
    {
        id: "12",
        title: "Game Developers",
        slug: "game-developers",
        tags: ["Unity", "Unreal", "C++"],
        description: "Game engineers who build immersive, performant experiences across all platforms.",
    },
    {
        id: "13",
        title: "Blockchain Developers",
        slug: "blockchain-developers",
        tags: ["Solidity", "Web3", "EVM"],
        description: "Smart contract and dApp developers with deep on-chain expertise.",
    },
    {
        id: "14",
        title: "Automation QA Engineers",
        slug: "automation-qa-engineers",
        tags: ["Playwright", "Jest", "Cypress"],
        description: "Quality engineers who prevent bugs before they ever reach production.",
    },
];

const skillServices = [
    { title: "React Developers", slug: "react-developers", category: "Frontend" },
    { title: "Next.js Developers", slug: "next.js-developers", category: "Frontend" },
    { title: "Vue.js Developers", slug: "vue.js-developers", category: "Frontend" },
    { title: "Angular Developers", slug: "angular-developers", category: "Frontend" },
    { title: "Three.js Developers", slug: "three.js-developers", category: "Frontend" },
    { title: "Node.js Developers", slug: "node.js-developers", category: "Backend" },
    { title: "JavaScript Developers", slug: "javascript-developers", category: "Backend" },
    { title: "Python Developers", slug: "python-developers", category: "Backend" },
    { title: "Django Developers", slug: "django-developers", category: "Backend" },
    { title: "Java Developers", slug: "java-developers", category: "Backend" },
    { title: "Ruby on Rails Developers", slug: "ruby-on-rails-developers", category: "Backend" },
    { title: "PHP Developers", slug: "php-developers", category: "Backend" },
    { title: "Laravel Developers", slug: "laravel-developers", category: "Backend" },
    { title: ".NET Developers", slug: ".net-developers", category: "Backend" },
    { title: "ASP.NET Developers", slug: "asp.net-developers", category: "Backend" },
    { title: "Unity Developers", slug: "unity-developers", category: "Game" },
    { title: "iOS Developers", slug: "ios-developers", category: "Mobile" },
    { title: "Flutter Developers", slug: "flutter-developers", category: "Mobile" },
    { title: "React Native Developers", slug: "react-native-developers", category: "Mobile" },
    { title: "Android Developers", slug: "android-developers", category: "Mobile" },
];

const skillCategories = ["Frontend", "Backend", "Mobile", "Game"];

export default function ServicesPage() {
    return (
        <div className="flex min-h-screen flex-col bg-background selection:bg-blue-100 selection:text-blue-900 relative">
            <GlobalBackground />
            <Navbar />
            <main className="grow pt-28 relative z-10">

                {/* ── HERO ── */}
                <section className="px-6 pt-12 pb-20">
                    <div className="container mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                        {/* Left Hero Content */}
                        <div className="lg:col-span-7">
                            <Animate direction="up" duration={650} delay={0}>
                                <p className="text-sm font-ibmplexmonomedium text-[#0066ff] uppercase tracking-widest mb-4">
                                    / What we offer
                                </p>
                            </Animate>
                            <Animate direction="up" duration={750} delay={80}>
                                <h1 className="text-6xl md:text-8xl font-black tracking-tight text-black leading-[0.95] mb-8 font-dmsans">
                                    Hire elite<br />
                                    <span className="text-[#064ce2]">engineers.</span>
                                </h1>
                            </Animate>
                            <Animate direction="up" duration={700} delay={160}>
                                <p className="text-black/80 text-lg md:text-xl max-w-2xl leading-relaxed font-dmsans mb-10">
                                    Every engineer on Bytedocker has passed our rigorous 7-step vetting process. Browse by role or skill — and get matched in 18 hours.
                                </p>
                            </Animate>
                            <Animate direction="up" duration={650} delay={240}>
                                <div className="flex flex-wrap gap-4">
                                    <Link href="/hire">
                                        <button className="relative border-[3px] border-[#0a0a0a] bg-[#064ce2] text-white text-sm font-black px-8 py-4 rounded-none uppercase tracking-widest transition-all duration-200 shadow-neo hover:shadow-neo-lg active:translate-y-0.5 group">
                                            <span className="flex items-center gap-2">
                                                Start Hiring
                                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                                            </span>
                                        </button>
                                    </Link>
                                    <Link href="/how-we-vet-developers">
                                        <button className="border-[3px] border-[#0a0a0a] text-foreground text-sm font-black px-8 py-4 rounded-none uppercase tracking-widest hover:bg-[#0a0a0a] hover:text-[#f5f0e8] transition-all duration-200 shadow-neo-sm hover:shadow-neo active:translate-y-0.5">
                                            How We Vet
                                        </button>
                                    </Link>
                                </div>
                            </Animate>
                        </div>

                        {/* Right Hero Stats 2x2 Grid */}
                        <Animate direction="left" duration={800} delay={200} className="lg:col-span-5 w-full">
                            <div className="grid grid-cols-2 gap-8 lg:gap-12">
                                {[
                                    { value: "18h", label: "Average Match Time" },
                                    { value: "120+", label: "Vetted Engineers" },
                                    { value: "97%", label: "Retention Rate" },
                                    { value: "8+", label: "Countries" },
                                ].map((stat, i) => (
                                    <Animate key={stat.label} direction="up" delay={250 + i * 60} duration={600}>
                                        <div className="flex flex-col justify-center">
                                            <p className="text-5xl sm:text-6xl lg:text-6xl xl:text-7xl font-black text-[#064ce2] font-dmsans tracking-tight mb-2 leading-none">{stat.value}</p>
                                            <p className="text-xs sm:text-sm font-ibmplexmonomedium text-black/60 uppercase tracking-widest font-bold leading-relaxed">{stat.label}</p>
                                        </div>
                                    </Animate>
                                ))}
                            </div>
                        </Animate>
                    </div>
                </section>

                {/* ── HIRE BY ROLE ── */}
                <section className="py-24 px-6">
                    <div className="container mx-auto max-w-[1200px]">

                        <Animate direction="up" duration={650} delay={0}>
                            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
                                <div>
                                    <p className="text-xs font-ibmplexmonomedium text-[#0066ff] uppercase tracking-widest mb-3">( 01 ) Hire by Role</p>
                                    <h2 className="text-4xl md:text-5xl font-black tracking-tight text-black font-dmsans leading-tight">
                                        Find the right<br />engineer for the job.
                                    </h2>
                                </div>

                            </div>
                        </Animate>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                            {roleServices.map((service, i) => (
                                <Animate key={service.slug} direction="up" duration={600} delay={Math.min(i * 50, 300)}>
                                    <Link href={`/services/${service.slug}`} className="group block h-full">
                                        <div className="h-full border-[3px] border-[#0a0a0a] bg-white p-6 shadow-neo hover:shadow-neo-lg hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-200 flex flex-col gap-4">
                                            <div className="flex items-start justify-between">
                                                <span className="text-xs font-ibmplexmonomedium text-[#0066ff] font-bold uppercase tracking-widest">{service.id}</span>
                                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-black/30 group-hover:text-[#064ce2] transition-colors group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"><path d="M7 17 17 7" /><path d="M7 7h10v10" /></svg>
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-black text-black font-dmsans tracking-tight leading-tight mb-2 group-hover:text-[#064ce2] transition-colors duration-200">
                                                    {service.title}
                                                </h3>
                                                <p className="text-sm text-black/70 font-dmsans leading-relaxed">
                                                    {service.description}
                                                </p>
                                            </div>
                                            <div className="flex flex-wrap gap-2 mt-auto pt-2">
                                                {service.tags.map((tag) => (
                                                    <span key={tag} className="text-[10px] font-ibmplexmonomedium font-bold uppercase tracking-widest px-2.5 py-1 border-[2px] border-[#0a0a0a] bg-[#B6C9E9] text-black">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </Link>
                                </Animate>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── HIRE BY SKILL ── */}
                <section className="py-24 px-6 border-t-[3px] border-[#0a0a0a] bg-[#f5f0e8]">
                    <div className="container mx-auto max-w-[1200px]">

                        <Animate direction="up" duration={650} delay={0}>
                            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
                                <div>
                                    <p className="text-xs font-ibmplexmonomedium text-[#0066ff] uppercase tracking-widest mb-3">( 02 ) Hire by Skill</p>
                                    <h2 className="text-4xl md:text-5xl font-black tracking-tight text-black font-dmsans leading-tight">
                                        Know your stack?<br />Find experts in it.
                                    </h2>
                                </div>
                                <p className="text-black/70 text-base max-w-sm font-dmsans">
                                    Search by technology or framework — we&apos;ll surface engineers with proven depth in exactly what you need.
                                </p>
                            </div>
                        </Animate>

                        {skillCategories.map((cat, catIdx) => (
                            <Animate key={cat} direction="up" duration={600} delay={catIdx * 80}>
                                <div className="mb-10">
                                    <div className="flex items-center gap-4 mb-5">
                                        <div className="h-[3px] w-6 bg-[#064ce2]" />
                                        <span className="text-[10px] font-ibmplexmonomedium font-bold uppercase tracking-widest text-black/50">{cat}</span>
                                    </div>
                                    <div className="flex flex-wrap gap-3">
                                        {skillServices.filter(s => s.category === cat).map((skill, i) => (
                                            <Animate key={skill.slug} direction="up" duration={500} delay={i * 40}>
                                                <Link href={`/services/${skill.slug}`}>
                                                    <div className="group flex items-center gap-2 px-5 py-3 border-[3px] border-[#0a0a0a] bg-white shadow-neo-sm hover:shadow-neo hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-150 cursor-pointer">
                                                        <span className="text-sm font-black text-black font-dmsans group-hover:text-[#064ce2] transition-colors duration-150">
                                                            {skill.title}
                                                        </span>
                                                        <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-black/30 group-hover:text-[#064ce2] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150"><path d="M7 17 17 7" /><path d="M7 7h10v10" /></svg>
                                                    </div>
                                                </Link>
                                            </Animate>
                                        ))}
                                    </div>
                                </div>
                            </Animate>
                        ))}
                    </div>
                </section>

                {/* ── CTA BANNER ── */}
                <Animate direction="up" duration={700} delay={0}>
                    <section className="px-6 py-24">
                        <div className="container mx-auto max-w-[1200px]">
                            <div className="border-[4px] border-[#0a0a0a] bg-[#0a0a0a] p-10 md:p-16 shadow-[8px_8px_0_#064ce2] flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                                <div>
                                    <p className="text-xs font-ibmplexmonomedium text-[#B6C9E9] uppercase tracking-widest mb-4">Not sure where to start?</p>
                                    <h2 className="text-3xl md:text-5xl font-black text-white font-dmsans tracking-tight leading-tight max-w-lg">
                                        Tell us what you need. We&apos;ll find the right fit.
                                    </h2>
                                </div>
                                <div className="flex flex-col gap-3 shrink-0">
                                    <Link href="/hire">
                                        <button className="w-full border-[3px] border-white bg-white text-black text-sm font-black px-10 py-4 rounded-none uppercase tracking-widest hover:bg-transparent hover:text-white transition-all duration-200 shadow-[4px_4px_0_#064ce2] hover:shadow-none active:translate-y-0.5">
                                            Submit a Brief
                                        </button>
                                    </Link>
                                    <Link href="/how-we-vet-developers">
                                        <button className="w-full border-[3px] border-white/30 text-white/70 text-sm font-black px-10 py-4 rounded-none uppercase tracking-widest hover:border-white hover:text-white transition-all duration-200">
                                            Our Vetting Process →
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </section>
                </Animate>

            </main>
            <Footer />
        </div>
    );
}
