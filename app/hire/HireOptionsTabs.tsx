"use client";

import { useState } from "react";
import HireBriefForm from "./HireBriefForm";
import CalendlyPanel from "./CalendlyPanel";

export default function HireOptionsTabs() {
    const [activeTab, setActiveTab] = useState<"calendly" | "brief">("calendly");

    return (
        <div className="max-w-4xl mx-auto w-full">
            {/* Tabs Switcher */}
            <div className="relative flex border-[4px] border-black bg-transparent p-1.5 mb-12 shadow-[8px_8px_0_#000] max-w-md mx-auto w-full select-none overflow-hidden">
                {/* Sliding background indicator */}
                <div
                    className={`absolute top-1.5 bottom-1.5 left-1.5 bg-black transition-transform duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                        activeTab === "calendly" 
                            ? "w-[calc(50%-6px)] translate-x-0" 
                            : "w-[calc(50%-6px)] translate-x-full"
                    }`}
                />

                <button
                    onClick={() => setActiveTab("calendly")}
                    className={`relative z-10 flex-1 py-3 text-center font-ibmplexmonomedium text-sm md:text-base font-black uppercase tracking-widest transition-colors duration-300 cursor-pointer ${
                        activeTab === "calendly" ? "text-white" : "text-black hover:text-black/70"
                    }`}
                >
                    Book a Call
                </button>
                <button
                    onClick={() => setActiveTab("brief")}
                    className={`relative z-10 flex-1 py-3 text-center font-ibmplexmonomedium text-sm md:text-base font-black uppercase tracking-widest transition-colors duration-300 cursor-pointer ${
                        activeTab === "brief" ? "text-white" : "text-black hover:text-black/70"
                    }`}
                >
                    Submit a Brief
                </button>
            </div>

            {/* Tab content area */}
            <div className="w-full">
                {activeTab === "calendly" ? (
                    <CalendlyPanel />
                ) : (
                    <HireBriefForm />
                )}
            </div>
        </div>
    );
}
