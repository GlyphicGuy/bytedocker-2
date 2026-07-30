import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FastProcessSteps from "@/app/how-we-vet-developers/components/FastProcessSteps";
import TopVettedDevelopers from "@/app/how-we-vet-developers/components/TopVettedDevelopers";
import TechInterviewsTimeline from "@/app/how-we-vet-developers/components/TechInterviewsTimeline";
import TooStrict from "@/app/how-we-vet-developers/components/TooStrict";
import WhyChooseUs from "@/app/how-we-vet-developers/components/WhyChooseUs";
import Testimonials from "@/app/how-we-vet-developers/components/Testimonials";
import VettingCTA from "@/app/how-we-vet-developers/components/VettingCTA";
import VettingHero from "@/app/how-we-vet-developers/components/VettingHero";

export const metadata = {
    title: "How We Vet Developers | Bytedocker Talent",
    description: "Learn about our rigorous multi-stage vetting process that ensures you only work with the top 1%.",
};

export default function VettingProcessPage() {
    return (
        <div className="flex min-h-screen flex-col bg-background selection:bg-accent-orange/20 selection:text-foreground">
            <Navbar />
            <main className="grow pt-20">
                <VettingHero />

                <FastProcessSteps />
                <div className="h-0 border-t-[3px] border-[#0a0a0a] bg-background"></div>
                <div id="top-vetted-developers">
                    <TopVettedDevelopers />
                </div>
                <div className="h-0 border-t-[3px] border-[#0a0a0a] bg-background"></div>
                <TechInterviewsTimeline />
                <div className="h-0 border-t-[3px] border-[#0a0a0a] bg-background"></div>
                <TooStrict />
                <div className="h-0 border-t-[3px] border-[#0a0a0a] bg-background"></div>
                <WhyChooseUs />
                <div className="h-0 border-t-[3px] border-[#0a0a0a] bg-background"></div>
                <Testimonials />
                <div className="h-0 border-t-[3px] border-[#0a0a0a] bg-background"></div>
                <VettingCTA />
            </main>
            <Footer />
        </div>
    );
}
