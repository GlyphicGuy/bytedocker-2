import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlobalBackground from "@/components/GlobalBackground";
import Image from "next/image";
import Animate from "@/components/ui/Animate";
import OurMission from "./components/OurMission";
import CompanyStats from "./components/CompanyStats";
import OurTheorySection from "./components/OurTheorySection";

export const metadata = {
    title: "About Us | Bytedocker Talent",
    description: "Learn about the mission, vision, and team driving Bytedocker forward.",
};

export default function AboutUsPage() {
    return (
        <div className="flex min-h-screen flex-col bg-background selection:bg-blue-100 selection:text-blue-900 relative">
            <GlobalBackground />
            <Navbar />
            <main className="grow pt-20 relative z-10">

                {/* Hero */}
                <section className="relative px-6 pt-20 pb-12 bg-transparent overflow-hidden flex items-center">
                    <div className="container mx-auto max-w-[1400px] relative z-10 flex flex-col md:flex-row gap-16 items-center">

                        {/* Illustration Card */}
                        <Animate direction="left" duration={800} delay={100} distance={40} className="hidden md:flex w-full md:w-[520px] shrink-0 items-center justify-center relative">
                            <div className="bg-white border-[4px] border-black shadow-[10px_10px_0_#000] p-6 rotate-1 hover:rotate-0 transition-transform duration-200 w-full aspect-[4/3] flex items-center justify-center overflow-hidden">
                                <Image
                                    src="/illustrations/about-hero-neo.svg"
                                    alt="About us graphic"
                                    width={520}
                                    height={400}
                                    className="w-full h-auto"
                                    priority
                                />
                            </div>
                        </Animate>

                        {/* Hero text */}
                        <div className="flex-1 max-w-2xl">
                            <Animate direction="up" duration={650} delay={0}>
                                <p className="text-sm font-ibmplexmonomedium text-black uppercase tracking-widest mb-6">
                                    Our mission
                                </p>
                            </Animate>
                            <Animate direction="up" duration={750} delay={80}>
                                <h1 className="text-6xl md:text-8xl font-black tracking-tight text-black leading-[0.98] mb-8 font-dmsans">
                                    Building the<br />
                                    <span className="text-[#064ce2]">Future of Work.</span>
                                </h1>
                            </Animate>
                            <Animate direction="up" duration={700} delay={180}>
                                <p className="text-black/80 text-lg md:text-xl max-w-2xl leading-relaxed font-dmsans">
                                    We started Bytedocker with a single goal: connect the most brilliant, overlooked talent in the world with companies building category-defining products.
                                </p>
                            </Animate>
                        </div>

                    </div>
                </section>

                <OurMission />

                <CompanyStats />

                <OurTheorySection />

            </main>
            <Footer />
        </div>
    );
}
