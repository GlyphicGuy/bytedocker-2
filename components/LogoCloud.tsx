"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Animate from "@/components/ui/Animate";

export default function LogoCloud() {
    const logos = [
        { name: "Google", color: "text-black" },
        { name: "Microsoft", color: "text-black" },
        { name: "Amazon", color: "text-black" },
        { name: "Meta", color: "text-black" },
        { name: "Stripe", color: "text-black" },
        { name: "OpenAI", color: "text-black" },
        { name: "Scale", color: "text-black" },
        { name: "Vercel", color: "text-black" },
        { name: "Retool", color: "text-black" },
        { name: "Linear", color: "text-black" },
    ];

    // Spotlight cards data — upload images at 400x500px (4:5 ratio)
    const spotlightCards = [
        {
            image: "/spotlight/spotlight-1.jpg",  // 400x500px
            name: "Aditya Sharma",
            role: "Senior Full-Stack Engineer",
            previousCompany: "Ex-Google",
        },
        {
            image: "/spotlight/spotlight-2.jpg",  // 400x500px
            name: "Priya Desai",
            role: "Staff Backend Engineer",
            previousCompany: "Ex-Stripe",
        },
        {
            image: "/spotlight/spotlight-3.jpg",  // 400x500px
            name: "Rohan Kapoor",
            role: "Lead ML Engineer",
            previousCompany: "Ex-Meta",
        },
        {
            image: "/spotlight/spotlight-2.jpg",  // 400x500px
            name: "Rohan Kapoor",
            role: "Lead ML Engineer",
            previousCompany: "Ex-Meta",
        },
    ];

    const [activeCard, setActiveCard] = useState(0);
    const carouselRef = useRef<HTMLDivElement>(null);

    // Auto-cycle the spotlight card every seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveCard((prev) => (prev + 1) % spotlightCards.length);
        }, 1900);
        return () => clearInterval(interval);
    }, [spotlightCards.length]);

    // Infinite carousel scroll
    useEffect(() => {
        const carousel = carouselRef.current;
        if (!carousel) return;

        let position = 0;
        const speed = 0.5;
        let animationId: number;

        const singleSetWidth = carousel.scrollWidth / 2;

        const scroll = () => {
            position += speed;
            if (position >= singleSetWidth) {
                position = 0;
            }
            carousel.style.transform = `translateX(-${position}px)`;
            animationId = requestAnimationFrame(scroll);
        };

        animationId = requestAnimationFrame(scroll);
        return () => cancelAnimationFrame(animationId);
    }, []);

    return (
        <div className="bg-transparent py-10 md:py-14 overflow-x-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col-reverse lg:flex-row items-stretch gap-12 lg:gap-16">

                    {/* Left: Spotlight Card (~35-40%) */}
                    <Animate direction="left" duration={700} delay={100} className="w-full lg:w-[20%] shrink-0">
                        <div className="relative w-full aspect-[4/5] overflow-hidden rounded-none border-[3px] border-[#0a0a0a] shadow-neo bg-[#f5f0e8]">
                            {spotlightCards.map((card, idx) => (
                                <div
                                    key={idx}
                                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${idx === activeCard ? "opacity-100 z-10" : "opacity-0 z-0"
                                        }`}
                                >
                                    {/* Image placeholder — upload 400x500px images to /public/spotlight/ */}
                                    <Image
                                        src={card.image}
                                        alt={card.name}
                                        fill
                                        className="object-cover"
                                        sizes="(max-width: 1024px) 100vw, 38vw"
                                    />

                                    {/* Gradient overlay for text readability */}
                                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0a0a0a]/80 to-transparent z-20"></div>

                                    {/* Card info at bottom */}
                                    <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 z-30">
                                        <p className="text-xl md:text-2xl font-black text-[#f5f0e8] font-family:var(--font-grotesk) uppercase tracking-tight">
                                            {card.name}
                                        </p>
                                        <p className="text-xs text-[#cccccc] font-ibmplexmonomedium uppercase tracking-wider mt-1">
                                            {card.role}
                                        </p>
                                        <p className="text-xs font-ibmplexmonomedium text-accent-orange uppercase tracking-widest font-black mt-1">
                                            {card.previousCompany}
                                        </p>
                                    </div>
                                </div>
                            ))}

                            {/* Pagination dots */}
                            <div className="absolute bottom-3 right-4 z-40 flex items-center gap-2">
                                {spotlightCards.map((_, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setActiveCard(idx)}
                                        className={`w-2 h-2 rounded-full transition-all duration-300 ${idx === activeCard
                                            ? "bg-accent-orange w-5"
                                            : "bg-[#f5f0e8]/50 hover:bg-[#f5f0e8]/80"
                                            }`}
                                    />
                                ))}
                            </div>
                        </div>
                    </Animate>

                    {/* Right: Title + Carousel (~60-65%) */}
                    <div className="flex-1 flex flex-col justify-center min-w-0">
                        <Animate direction="up" duration={700} delay={80}>
                            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-[#0a0a0a] font-family:var(--font-grotesk) uppercase tracking-tight leading-[1.1] mb-10 md:mb-14">
                                Engineers<br />previously at
                            </h2>
                        </Animate>

                        {/* Carousel — fixed max-width container showing 5-6 logos at a time, bounded away from screen edge */}
                        <Animate direction="up" duration={700} delay={200}>
                            <div className="relative overflow-hidden w-full max-w-[1300px]">
                                {/* Fade edges for smooth visual blending */}
                                <div className="absolute inset-y-0 left-0 w-12 md:w-16 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
                                <div className="absolute inset-y-0 right-0 w-16 md:w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>

                                {/* Scrolling container */}
                                <div className="h-20 md:h-24 flex items-center overflow-hidden">
                                    <div
                                        ref={carouselRef}
                                        className="flex gap-6 items-center will-change-transform transition-none"
                                    >
                                        {[...logos, ...logos].map((logo, idx) => (
                                            <div
                                                key={idx}
                                                className="flex-shrink-0 w-[140px] md:w-[150px] flex items-center justify-center px-3 group cursor-default"
                                            >
                                                <span className={`text-xl md:text-2xl font-black uppercase tracking-tighter transition-all duration-300 opacity-30 group-hover:opacity-80 ${logo.color}`}>
                                                    {logo.name}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Animate>
                    </div>

                </div>
            </div>
        </div>
    );
}
