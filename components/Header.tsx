"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
    const [isCoursesOpen, setIsCoursesOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeMobileMenu, setActiveMobileMenu] = useState<"main" | "courses" | "courses-secondary" | "courses-secondary-science">("main");

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(false);
        setTimeout(() => setActiveMobileMenu("main"), 300);
    };

    return (
        <header className="w-full py-6 px-6 min-[880px]:px-12 bg-white shadow-sm z-20 relative flex flex-col min-[880px]:flex-row items-center justify-between gap-4">
            <div className="w-full min-[880px]:w-auto flex justify-between items-center">
                <Link href="/" aria-label="Brand">
                    <div className="text-2xl font-bold tracking-tight text-primary-blue">
                        <span className="text-emphasis-orange">W</span>att{' '}
                        <span className="text-emphasis-orange">E</span>ducation
                    </div>
                </Link>

                <button
                    className="min-[880px]:hidden text-primary-blue p-2 -mr-2 cursor-pointer"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle mobile menu"
                    aria-expanded={isMobileMenuOpen}
                >
                    {isMobileMenuOpen ? (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                        </svg>
                    )}
                </button>
            </div>

            <nav aria-label="Main Navigation" className={`${isMobileMenuOpen ? "flex" : "hidden"} min-[880px]:flex w-full min-[880px]:w-auto mt-2 min-[880px]:mt-0 flex-col min-[880px]:flex-row items-center gap-6`}>

                {/* Mobile Navigation Wrapper */}
                <div className={`${isMobileMenuOpen ? "flex" : "hidden"} min-[880px]:hidden flex-col w-full py-4 border-t border-slate-100`}>
                    {/* Level 1: Main Menu */}
                    <ul className={`space-y-2 transition-all duration-300 ${activeMobileMenu === "main" ? "opacity-100 translate-x-0 block visible" : "opacity-0 -translate-x-4 hidden invisible absolute"}`}>
                        <li><Link href="/" onClick={toggleMobileMenu} className="block w-full p-3 text-text-primary hover:text-interactive-blue hover:bg-slate-50 font-medium rounded-md text-left transition-colors">Home</Link></li>
                        <li><Link href="/why-we" onClick={toggleMobileMenu} className="block w-full p-3 text-text-primary hover:text-interactive-blue hover:bg-slate-50 font-medium rounded-md text-left transition-colors">Why WE</Link></li>
                        <li>
                            <button
                                className="w-full flex items-center justify-between p-3 text-text-primary hover:text-interactive-blue hover:bg-slate-50 font-medium rounded-md transition-colors"
                                onClick={() => setActiveMobileMenu("courses")}
                            >
                                Courses
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-slate-400">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                                </svg>
                            </button>
                        </li>
                        <li><Link href="/our-team" onClick={toggleMobileMenu} className="block w-full p-3 text-text-primary hover:text-interactive-blue hover:bg-slate-50 font-medium rounded-md text-left transition-colors">Our Team</Link></li>
                        <li><Link href="/timetable" onClick={toggleMobileMenu} className="block w-full p-3 text-text-primary hover:text-interactive-blue hover:bg-slate-50 font-medium rounded-md text-left transition-colors">Timetable</Link></li>
                        <li><Link href="/pricing" onClick={toggleMobileMenu} className="block w-full p-3 text-text-primary hover:text-interactive-blue hover:bg-slate-50 font-medium rounded-md text-left transition-colors">Pricing</Link></li>
                        <li><Link href="/contact" onClick={toggleMobileMenu} className="block w-full p-3 text-text-primary hover:text-interactive-blue hover:bg-slate-50 font-medium rounded-md text-left transition-colors">Contact</Link></li>
                    </ul>

                    {/* Level 2: Courses Menu */}
                    <ul className={`space-y-2 mt-4 transition-all duration-300 ${activeMobileMenu === "courses" ? "opacity-100 translate-x-0 block visible" : "opacity-0 translate-x-4 hidden invisible absolute"}`}>
                        <li>
                            <button
                                onClick={() => setActiveMobileMenu("main")}
                                className="w-full flex items-center gap-3 p-3 text-text-primary hover:text-interactive-blue hover:bg-slate-50 font-medium rounded-md transition-all"
                            >
                                <div className="bg-slate-100 p-1.5 rounded-lg text-text-primary">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                                    </svg>
                                </div>
                                Back to Menu
                            </button>
                        </li>
                        <div className="h-px bg-slate-100 my-2 mx-3"></div>
                        <li>
                            <Link href="/courses/primary" onClick={toggleMobileMenu} className="block w-full p-3 pl-6 text-text-primary hover:text-interactive-blue hover:bg-slate-50 font-medium rounded-md text-left transition-colors">
                                Primary
                            </Link>
                        </li>
                        <li>
                            <Link href="/courses/intermediate" onClick={toggleMobileMenu} className="block w-full p-3 pl-6 text-text-primary hover:text-interactive-blue hover:bg-slate-50 font-medium rounded-md text-left transition-colors">
                                Intermediate
                            </Link>
                        </li>
                        <li>
                            <button
                                className="w-full flex items-center justify-between p-3 pl-6 text-text-primary hover:text-interactive-blue hover:bg-slate-50 font-medium rounded-md transition-colors"
                                onClick={() => setActiveMobileMenu("courses-secondary")}
                            >
                                Secondary
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-slate-400">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                                </svg>
                            </button>
                        </li>
                        <li>
                            <Link href="/courses/olympiad" onClick={toggleMobileMenu} className="block w-full p-3 pl-6 text-text-primary hover:text-interactive-blue hover:bg-slate-50 font-medium rounded-md text-left transition-colors">
                                Olympiad
                            </Link>
                        </li>
                        <li>
                            <Link href="/courses/university" onClick={toggleMobileMenu} className="block w-full p-3 pl-6 text-text-primary hover:text-interactive-blue hover:bg-slate-50 font-medium rounded-md text-left transition-colors">
                                University
                            </Link>
                        </li>
                    </ul>

                    {/* Level 3: Secondary Courses Mobile Menu */}
                    <ul className={`space-y-2 mt-4 transition-all duration-300 ${activeMobileMenu === "courses-secondary" ? "opacity-100 translate-x-0 block visible" : "opacity-0 translate-x-4 hidden invisible absolute"}`}>
                        <li>
                            <button
                                onClick={() => setActiveMobileMenu("courses")}
                                className="w-full flex items-center gap-3 p-3 text-text-primary hover:text-interactive-blue hover:bg-slate-50 font-medium rounded-md transition-all"
                            >
                                <div className="bg-slate-100 p-1.5 rounded-lg text-text-primary">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                                    </svg>
                                </div>
                                Back to Courses
                            </button>
                        </li>
                        <div className="h-px bg-slate-100 my-2 mx-3"></div>
                        <li>
                            <Link href="/courses/secondary" onClick={toggleMobileMenu} className="block w-full p-4 pl-6 text-primary-blue hover:text-interactive-blue hover:bg-slate-50 font-semibold rounded-md text-left transition-colors border-l-4 border-interactive-blue bg-light-blue shadow-sm mb-2">
                                Introduction
                            </Link>
                        </li>
                        <li>
                            <Link href="/courses/secondary/english" onClick={toggleMobileMenu} className="block w-full p-3 pl-6 text-text-primary hover:text-interactive-blue hover:bg-slate-50 font-medium rounded-md text-left transition-colors">
                                English
                            </Link>
                        </li>
                        <li>
                            <Link href="/courses/secondary/mathematics" onClick={toggleMobileMenu} className="block w-full p-3 pl-6 text-text-primary hover:text-interactive-blue hover:bg-slate-50 font-medium rounded-md text-left transition-colors">
                                Mathematics
                            </Link>
                        </li>
                        <li>
                            <button
                                onClick={() => setActiveMobileMenu("courses-secondary-science")}
                                className="w-full flex items-center justify-between p-3 pl-6 text-text-primary hover:text-interactive-blue hover:bg-slate-50 font-medium rounded-md transition-colors"
                            >
                                Science
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-slate-400">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                                </svg>
                            </button>
                        </li>
                    </ul>

                    {/* Level 3: Secondary -> Science */}
                    <ul className={`space-y-2 mt-4 transition-all duration-300 ${activeMobileMenu === "courses-secondary-science" ? "opacity-100 translate-x-0 block visible" : "opacity-0 translate-x-4 hidden invisible absolute"}`}>
                        <li>
                            <button
                                onClick={() => setActiveMobileMenu("courses-secondary")}
                                className="w-full flex items-center gap-3 p-3 text-text-primary hover:text-interactive-blue hover:bg-slate-50 font-medium rounded-md transition-all"
                            >
                                <div className="bg-slate-100 p-1.5 rounded-lg text-text-primary">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
                                    </svg>
                                </div>
                                Back to Secondary Courses
                            </button>
                        </li>
                        <div className="h-px bg-slate-100 my-2 mx-3"></div>
                        <li>
                            <Link href="/courses/secondary/chemistry" onClick={toggleMobileMenu} className="block w-full p-3 pl-6 text-text-primary hover:text-interactive-blue hover:bg-slate-50 font-medium rounded-md text-left transition-colors">
                                Chemistry
                            </Link>
                        </li>
                        <li>
                            <Link href="/courses/secondary/physics" onClick={toggleMobileMenu} className="block w-full p-3 pl-6 text-text-primary hover:text-interactive-blue hover:bg-slate-50 font-medium rounded-md text-left transition-colors">
                                Physics
                            </Link>
                        </li>
                        <li>
                            <Link href="/courses/secondary/biology" onClick={toggleMobileMenu} className="block w-full p-3 pl-6 text-text-primary hover:text-interactive-blue hover:bg-slate-50 font-medium rounded-md text-left transition-colors">
                                Biology
                            </Link>
                        </li>
                        <li>
                            <Link href="/courses/secondary/earth-science" onClick={toggleMobileMenu} className="block w-full p-3 pl-6 text-text-primary hover:text-interactive-blue hover:bg-slate-50 font-medium rounded-md text-left transition-colors">
                                Earth Science
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Desktop Navigation */}
                <div className="hidden min-[880px]:flex items-center gap-6">
                    <Link href="/" className="text-text-primary hover:text-interactive-blue font-medium transition-colors w-full text-center min-[880px]:w-auto min-[880px]:text-left py-2 min-[880px]:py-0">Home</Link>
                    <Link href="/why-we" className="text-text-primary hover:text-interactive-blue font-medium transition-colors w-full text-center min-[880px]:w-auto min-[880px]:text-left py-2 min-[880px]:py-0">Why WE</Link>

                    <div
                        className="relative"
                        onMouseEnter={() => setIsCoursesOpen(true)}
                        onMouseLeave={() => setIsCoursesOpen(false)}
                        onFocus={() => setIsCoursesOpen(true)}
                        onBlur={() => setIsCoursesOpen(false)}
                    >
                        <button className="flex items-center gap-1 text-text-primary hover:text-interactive-blue font-medium transition-colors cursor-pointer" aria-expanded={isCoursesOpen}>
                            Courses
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={`w-4 h-4 transition-transform duration-200 ${isCoursesOpen ? "rotate-180" : ""}`}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                            </svg>
                        </button>
                        <div className={`absolute top-full left-0 mt-2 w-64 bg-white border border-slate-200 rounded-md shadow-lg transition-all duration-200 origin-top-left ${isCoursesOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"
                            }`}>
                            <ul className="py-2">
                                <li><Link href="/courses/primary" onClick={() => setIsCoursesOpen(false)} className="block px-4 py-2 text-sm text-text-primary hover:bg-light-blue hover:text-interactive-blue transition-colors">Primary</Link></li>
                                <li><Link href="/courses/intermediate" onClick={() => setIsCoursesOpen(false)} className="block px-4 py-2 text-sm text-text-primary hover:bg-light-blue hover:text-interactive-blue transition-colors">Intermediate</Link></li>
                                <li className="group/secondary relative">
                                    <Link href="/courses/secondary" onClick={() => setIsCoursesOpen(false)} className="flex items-center justify-between px-4 py-2 text-sm text-text-primary hover:bg-light-blue hover:text-interactive-blue transition-colors cursor-pointer">
                                        Secondary
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                                        </svg>
                                    </Link>

                                    {/* Secondary Level Dropdown with Fly-out */}
                                    <div className="absolute top-0 left-full ml-0 w-48 bg-white border border-slate-200 rounded-md shadow-lg opacity-0 invisible group-hover/secondary:opacity-100 group-hover/secondary:visible transition-all duration-200 origin-top-left -mt-2">
                                        <ul className="py-2">
                                            <li><Link href="/courses/secondary" className="block px-4 py-2 text-sm text-text-primary hover:bg-light-blue hover:text-interactive-blue transition-colors">Introduction</Link></li>
                                            <li><Link href="/courses/secondary/english" className="block px-4 py-2 text-sm text-text-primary hover:bg-light-blue hover:text-interactive-blue transition-colors">English</Link></li>
                                            <li><Link href="/courses/secondary/mathematics" className="block px-4 py-2 text-sm text-text-primary hover:bg-light-blue hover:text-interactive-blue transition-colors">Mathematics</Link></li>

                                            {/* Science Flyout item */}
                                            <li className="relative group/science">
                                                <div className="w-full flex items-center justify-between px-4 py-2 text-sm text-text-primary hover:text-interactive-blue hover:bg-light-blue transition-colors cursor-pointer">
                                                    <span>Science</span>
                                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-3 h-3">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                                                    </svg>
                                                </div>

                                                {/* Third level fly-out */}
                                                <div className="absolute top-0 left-full ml-0 w-48 bg-white border border-slate-200 rounded-md shadow-lg opacity-0 invisible group-hover/science:opacity-100 group-hover/science:visible transition-all duration-200 origin-top-left -mt-2">
                                                    <ul className="py-2">
                                                        <li><Link href="/courses/secondary/chemistry" className="block px-4 py-2 text-sm text-text-primary hover:bg-light-blue hover:text-interactive-blue transition-colors">Chemistry</Link></li>
                                                        <li><Link href="/courses/secondary/physics" className="block px-4 py-2 text-sm text-text-primary hover:bg-light-blue hover:text-interactive-blue transition-colors">Physics</Link></li>
                                                        <li><Link href="/courses/secondary/biology" className="block px-4 py-2 text-sm text-text-primary hover:bg-light-blue hover:text-interactive-blue transition-colors">Biology</Link></li>
                                                        <li><Link href="/courses/secondary/earth-science" className="block px-4 py-2 text-sm text-text-primary hover:bg-light-blue hover:text-interactive-blue transition-colors">Earth Science</Link></li>
                                                    </ul>
                                                </div>
                                            </li>
                                        </ul>
                                    </div>
                                </li>
                                <li><Link href="/courses/olympiad" onClick={() => setIsCoursesOpen(false)} className="block px-4 py-2 text-sm text-text-primary hover:bg-light-blue hover:text-interactive-blue transition-colors">Olympiad</Link></li>
                                <li><Link href="/courses/university" onClick={() => setIsCoursesOpen(false)} className="block px-4 py-2 text-sm text-text-primary hover:bg-light-blue hover:text-interactive-blue transition-colors">University</Link></li>
                            </ul>
                        </div>
                    </div>

                    <Link href="/our-team" className="text-text-primary hover:text-interactive-blue font-medium transition-colors w-full text-center min-[880px]:w-auto min-[880px]:text-left py-2 min-[880px]:py-0">Our Team</Link>
                    <Link href="/timetable" className="text-text-primary hover:text-interactive-blue font-medium transition-colors w-full text-center min-[880px]:w-auto min-[880px]:text-left py-2 min-[880px]:py-0">Timetable</Link>
                    <Link href="/pricing" className="text-text-primary hover:text-interactive-blue font-medium transition-colors w-full text-center min-[880px]:w-auto min-[880px]:text-left py-2 min-[880px]:py-0">Pricing</Link>
                    <Link href="/contact" className="text-text-primary hover:text-interactive-blue font-medium transition-colors w-full text-center min-[880px]:w-auto min-[880px]:text-left py-2 min-[880px]:py-0">Contact</Link>
                </div>
            </nav>
        </header>
    );
}
