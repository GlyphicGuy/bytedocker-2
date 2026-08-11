import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlobalBackground from "@/components/GlobalBackground";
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
        <div className="flex min-h-screen flex-col bg-background selection:bg-blue-100 selection:text-blue-900 relative">
            <GlobalBackground />
            <Navbar />
            <main className="grow pt-20 relative z-10">
                <VettingHero />
                <FastProcessSteps />
                <div id="top-vetted-developers">
                    <TopVettedDevelopers />
                </div>
                <TechInterviewsTimeline />
                <TooStrict />
                <WhyChooseUs />
                <Testimonials />
                <VettingCTA />
            </main>
            <Footer />
        </div>
    );
}
