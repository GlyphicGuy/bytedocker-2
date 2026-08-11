"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import Animate from "@/components/ui/Animate";

// Dynamic imports → no SSR (Three.js + DOM APIs are browser-only)
const HeroMouseSpotlight = dynamic(
  () => import("@/components/HeroMouseSpotlight"),
  { ssr: false }
);

export default function Hero() {
  return (
    <>
      {/* ── Layer 1: Blurred radial-gradient DOM spotlight (follows cursor)   */}
      <HeroMouseSpotlight />

      {/* ── Layer 2: Hero section content                                     */}
      <section
        id="hero-section"
        className="relative px-4 md:px-6 pt-44 md:pt-56 pb-8 md:pb-14 bg-transparent flex flex-col items-center overflow-hidden"
        style={{ zIndex: 2 }}
      >
        {/* Main Content */}
        <div className="relative z-10 w-full max-w-[1000px] text-center">

          {/* Main Heading */}
          <Animate direction="up" duration={700} delay={100} threshold={0.05}>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight text-foreground leading-[1.2] md:leading-[1.15] mb-8 max-w-4xl mx-auto text-center font-dmsans uppercase" style={{ fontWeight: 950 }}>
              Elite Engineers<br />For High velocity<br /> Companies.
            </h1>
          </Animate>

          {/* Subheading */}
          <Animate direction="up" duration={700} delay={220} threshold={0.05}>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto text-center mb-12 md:mb-16 font-dmsans">
              Hire top 1% Senior developers matched to your company immediately. No hiring chaos. No long interviews. No guesswork. No babysitting.
            </p>
          </Animate>

          {/* CTA Buttons */}
          <Animate direction="up" duration={700} delay={340} threshold={0.05}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 md:mb-20">
              <Link href="/hire">
                <button className="bg-accent-orange hover:bg-[#064ce2] hover:shadow-lg text-[#f5f0e8] font-black text-sm px-8 py-3 rounded-none uppercase tracking-widest transition-all cursor-pointer font-ibmplexmonomedium border-[3px] border-accent-orange transform hover:scale-105">
                  Hire Now
                </button>
              </Link>
              <Link href="/for-developers">
                <button className="bg-transparent hover:bg-[#0a0a0a] hover:text-[#f5f0e8] hover:bg-opacity-8 text-foreground font-black text-sm px-8 py-3 rounded-none uppercase tracking-widest transition-all cursor-pointer font-ibmplexmonomedium border-[3px] border-[#0a0a0a] transform hover:scale-105">
                  Apply as Developer
                </button>
              </Link>
            </div>
          </Animate>

          {/* Key Stats */}
          <div className="flex flex-col md:flex-row items-center justify-between w-full relative">
            <Animate direction="up" duration={700} delay={460} className="flex-1 w-full">
              <div className="p-8 md:p-10 flex flex-col items-center justify-center relative group transition-all">
                <p className="text-5xl md:text-6xl font-black text-foreground dark:text-[#f5f0e8] tracking-tight">&lt; 18h</p>
                <p className="text-xs font-ibmplexmonomedium text-accent-orange uppercase tracking-widest font-black mt-3">Turnaround</p>
              </div>
            </Animate>

            {/* Divider 1 */}
            <div className="hidden md:block w-[1px] h-12 bg-[#0a0a0a]/15 dark:bg-[#f5f0e8]/15 self-center"></div>
            <div className="md:hidden w-16 h-[1px] bg-[#0a0a0a]/15 dark:bg-[#f5f0e8]/15 my-2"></div>

            <Animate direction="up" duration={700} delay={540} className="flex-1 w-full">
              <div className="p-8 md:p-10 flex flex-col items-center justify-center relative group transition-all">
                <p className="text-5xl md:text-6xl font-black text-foreground dark:text-[#f5f0e8] tracking-tight">97%</p>
                <p className="text-xs font-ibmplexmonomedium text-accent-orange uppercase tracking-widest font-black mt-3">Retention Rate</p>
              </div>
            </Animate>

            {/* Divider 2 */}
            <div className="hidden md:block w-[1px] h-12 bg-[#0a0a0a]/15 dark:bg-[#f5f0e8]/15 self-center"></div>
            <div className="md:hidden w-16 h-[1px] bg-[#0a0a0a]/15 dark:bg-[#f5f0e8]/15 my-2"></div>

            <Animate direction="up" duration={700} delay={620} className="flex-1 w-full">
              <div className="p-8 md:p-10 flex flex-col items-center justify-center relative group transition-all">
                <p className="text-5xl md:text-6xl font-black text-foreground dark:text-[#f5f0e8] tracking-tight">2022</p>
                <p className="text-xs font-ibmplexmonomedium text-accent-orange uppercase tracking-widest font-black mt-3">Vetting Since</p>
              </div>
            </Animate>
          </div>

        </div>
      </section>
    </>
  );
}
