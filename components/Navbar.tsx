"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isCompaniesOpen, setIsCompaniesOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const companiesHoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const servicesHoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Determine if scrolled enough to change appearance
      setIsScrolled(currentScrollY > 20);

      // Smart Header Logic: Hide on scroll down, show on scroll up (unless mobile menu is open)
      if (currentScrollY > lastScrollY.current && currentScrollY > 100 && !isMobileMenuOpen) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (companiesHoverTimeoutRef.current) clearTimeout(companiesHoverTimeoutRef.current);
      if (servicesHoverTimeoutRef.current) clearTimeout(servicesHoverTimeoutRef.current);
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <nav
        className={`fixed left-4 right-4 mx-auto max-w-[1400px] z-50 font-ibmplexmonomedium transition-all duration-300 ease-in-out bg-background/95 backdrop-blur-md border-[3px] border-[#0a0a0a] dark:border-[#f5f0e8] shadow-neo ${isScrolled ? "top-3 py-2.5" : "top-4 md:top-6 py-4"
          } ${isVisible ? "translate-y-0 opacity-100" : "-translate-y-32 opacity-0 pointer-events-none"}`}
      >
        <div className="container mx-auto px-6 max-w-[1400px] flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <h2 className="text-2xl font-montserrat font-bold tracking-tighter uppercase text-black">
              bytedocker
            </h2>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            <div
              onMouseEnter={() => {
                if (companiesHoverTimeoutRef.current) {
                  clearTimeout(companiesHoverTimeoutRef.current);
                  companiesHoverTimeoutRef.current = null;
                }
                setIsCompaniesOpen(true);
              }}
              onMouseLeave={() => {
                companiesHoverTimeoutRef.current = setTimeout(() => {
                  setIsCompaniesOpen(false);
                }, 150);
              }}
              className="h-full py-2"
            >
              <DropdownMenu open={isCompaniesOpen} onOpenChange={setIsCompaniesOpen}>
                <DropdownMenuTrigger className="text-[15px] font-bold text-foreground hover:text-[#0066ff] transition-colors uppercase tracking-wider flex items-center gap-1 focus:outline-none cursor-pointer font-dmsans">
                  For Companies
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 mt-2 font-ibmplexmonomedium p-2 bg-background border-[3px] border-[#0a0a0a] shadow-neo-lg">
                  <Link href="/how-we-vet-developers" className="w-full block">
                    <DropdownMenuItem className="cursor-pointer hover:bg-transparent focus:bg-transparent p-3 group">
                      <span className="font-bold text-foreground text-[14px] transition-transform duration-150 group-hover:translate-x-1 inline-block">How we vet developers</span>
                    </DropdownMenuItem>
                  </Link>
                  <Link href="/faq-for-companies" className="w-full block">
                    <DropdownMenuItem className="cursor-pointer hover:bg-transparent focus:bg-transparent p-3 group">
                      <span className="font-bold text-foreground text-[14px] transition-transform duration-150 group-hover:translate-x-1 inline-block">FAQ for companies</span>
                    </DropdownMenuItem>
                  </Link>
                  <Link href="/testimonials" className="w-full block">
                    <DropdownMenuItem className="cursor-pointer hover:bg-transparent focus:bg-transparent p-3 group">
                      <span className="font-bold text-foreground text-[14px] transition-transform duration-150 group-hover:translate-x-1 inline-block">Testimonials</span>
                    </DropdownMenuItem>
                  </Link>
                  <Link href="/about-us" className="w-full block">
                    <DropdownMenuItem className="cursor-pointer hover:bg-transparent focus:bg-transparent p-3 group">
                      <span className="font-bold text-foreground text-[14px] transition-transform duration-150 group-hover:translate-x-1 inline-block">About us</span>
                    </DropdownMenuItem>
                  </Link>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div
              onMouseEnter={() => {
                if (servicesHoverTimeoutRef.current) {
                  clearTimeout(servicesHoverTimeoutRef.current);
                  servicesHoverTimeoutRef.current = null;
                }
                setIsServicesOpen(true);
              }}
              onMouseLeave={() => {
                servicesHoverTimeoutRef.current = setTimeout(() => setIsServicesOpen(false), 150);
              }}
              className="h-full py-2"
            >
              <DropdownMenu open={isServicesOpen} onOpenChange={setIsServicesOpen}>
                <DropdownMenuTrigger className="text-[15px] font-bold text-foreground hover:text-[#0066ff] transition-colors uppercase tracking-wider flex items-center gap-1 focus:outline-none cursor-pointer font-dmsans">
                  Services
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-64 mt-2 p-2 bg-background border-[3px] border-[#0a0a0a] shadow-neo-lg" align="start" sideOffset={12}>
                  {[
                    { label: "Full-stack Developers", slug: "full-stack-developers" },
                    { label: "Front-end Developers", slug: "front-end-developers" },
                    { label: "Back-end Developers", slug: "back-end-developers" },
                    { label: "AI Engineers", slug: "ai-engineers" },
                    { label: "DevOps Engineers", slug: "devops" },
                    { label: "Mobile Developers", slug: "mobile-developers" },
                  ].map((s) => (
                    <Link key={s.slug} href={`/services/${s.slug}`} className="w-full block">
                      <DropdownMenuItem className="cursor-pointer hover:bg-transparent focus:bg-transparent p-3 group">
                        <span className="font-bold text-foreground text-[13px] transition-transform duration-150 group-hover:translate-x-1 inline-block">{s.label}</span>
                      </DropdownMenuItem>
                    </Link>
                  ))}
                  <div className="border-t-[2px] border-[#0a0a0a] mt-1 pt-1">
                    <Link href="/services" className="w-full block">
                      <DropdownMenuItem className="cursor-pointer hover:bg-transparent focus:bg-transparent p-3 group">
                        <span className="font-black text-[#064ce2] text-[13px] uppercase tracking-widest flex items-center gap-2 group-hover:gap-3 transition-all duration-150">
                          View all services
                          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
                        </span>
                      </DropdownMenuItem>
                    </Link>
                  </div>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {[
              { name: "For Developers", href: "/for-developers" },
              { name: "About Us", href: "/about-us" }
            ].map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-[15px] font-bold text-foreground hover:text-[#0066ff] transition-colors uppercase tracking-wider font-dmsans"
              >
                {item.name}
              </Link>
            ))}

          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-3">
              <Link href="/find-jobs">
                <button className="border-[3px] border-[#0a0a0a] text-foreground text-[13px] font-black px-6 py-3 rounded-none uppercase tracking-widest hover:bg-[#0a0a0a] hover:text-[#f5f0e8] hover:shadow-neo transition-all active:translate-y-0.5 shadow-neo-sm border-[#0a0a0a]">
                  Find Jobs
                </button>
              </Link>
              <Link href="/hire">
                <button className="relative border-[3px] border-[#0a0a0a] bg-accent-orange text-foreground text-[13px] font-black px-8 py-3 rounded-none uppercase tracking-widest transition-all duration-300 shadow-neo-sm hover:shadow-neo-lg active:translate-y-0.5 group hover:bg-accent-orange before:absolute before:inset-0 before:bg-[#0a0a0a] before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-10">
                  <span className="relative z-10 flex items-center gap-2 text-white">
                    Hire Now
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:rotate-12">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-slate-900 focus:outline-none"
            >
              {isMobileMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
              )}
            </button>
          </div>
        </div>

      </nav>
      {/* Mobile Menu Overlay */}
      <div className={`lg:hidden fixed left-4 right-4 z-40 bg-background transition-all duration-300 ease-in-out border-[3px] border-[#0a0a0a] dark:border-[#f5f0e8] shadow-neo overflow-hidden ${isScrolled ? "top-[76px]" : "top-[92px] md:top-[104px]"
        } ${isMobileMenuOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-4 pointer-events-none"}`}>
        <div className="flex flex-col p-6 gap-6 overflow-y-auto max-h-[calc(100vh-120px)]">
          <div className="space-y-4">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Main</p>
            <div className="flex flex-col gap-6">
              <Link onClick={() => setIsMobileMenuOpen(false)} href="/for-developers" className="text-2xl font-bold text-foreground font-dmsans uppercase">For Developers</Link>
              <Link onClick={() => setIsMobileMenuOpen(false)} href="/about-us" className="text-2xl font-bold text-foreground font-dmsans uppercase">About Us</Link>
              <Link onClick={() => setIsMobileMenuOpen(false)} href="/case-studies" className="text-2xl font-bold text-foreground font-dmsans uppercase">Case Studies</Link>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Services</p>
            <div className="flex flex-col gap-5">
              <Link onClick={() => setIsMobileMenuOpen(false)} href="/services" className="text-2xl font-bold text-foreground font-dmsans uppercase">All Services</Link>
              <Link onClick={() => setIsMobileMenuOpen(false)} href="/how-we-vet-developers" className="text-2xl font-bold text-foreground font-dmsans uppercase">How We Vet</Link>
            </div>
          </div>

          <div className="mt-auto space-y-4 pt-8">
            <Link onClick={() => setIsMobileMenuOpen(false)} href="/hire" className="relative block w-full text-center border-[3px] border-[#0a0a0a] bg-accent-orange text-white hover:bg-accent-orange p-4 rounded-none font-black uppercase tracking-widest text-sm transition-all hover:shadow-neo-lg active:translate-y-0.5 shadow-neo-sm overflow-hidden before:absolute before:inset-0 before:bg-[#0a0a0a] before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-10 group">
              <span className="relative z-10 flex items-center justify-center gap-2">
                Hire Now
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:rotate-12">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </Link>
            <Link onClick={() => setIsMobileMenuOpen(false)} href="/find-jobs" className="block w-full text-center border-[3px] border-[#0a0a0a] text-foreground p-4 rounded-none font-black uppercase tracking-widest text-sm transition-all active:translate-y-0.5 shadow-neo-sm">Find Jobs</Link>
          </div>
        </div>
      </div>
    </>
  );
}


