import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import TheoryHero from "./components/TheoryHero";
import CorePrinciples from "./components/CorePrinciples";
import FoundersDilemma from "./components/FoundersDilemma";
import HowWeApplyIt from "./components/HowWeApplyIt";
import TheoryCTA from "./components/TheoryCTA";

export const metadata = {
    title: "Our Theory: Poka-Yoke Engineering | Bytedocker Talent",
    description: "Learn how we engineer for zero-failure and build resilient teams. Discover the Poka-Yoke philosophy driving our vetting process.",
};

export default function OurTheoryPage() {
    return (
        <div className="flex min-h-screen flex-col bg-background selection:bg-accent-orange/20 selection:text-foreground">
            <Navbar />
            <main className="grow pt-20">
                <TheoryHero />
                <div className="h-0 border-t-[3px] border-[#0a0a0a] bg-background"></div>
                <CorePrinciples />
                <div className="h-0 border-t-[3px] border-[#0a0a0a] bg-background"></div>
                <FoundersDilemma />
                <div className="h-0 border-t-[3px] border-[#0a0a0a] bg-background"></div>
                <HowWeApplyIt />
                <div className="h-0 border-t-[3px] border-[#0a0a0a] bg-background"></div>
                <TheoryCTA />
            </main>
            <Footer />
        </div>
    );
}
