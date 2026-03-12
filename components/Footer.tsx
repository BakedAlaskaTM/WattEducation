"use client";

import Link from "next/link";
import { useState } from "react";

export default function Footer() {
    const [isMobileCoursesOpen, setIsMobileCoursesOpen] = useState(false);

    return (
        <footer className="bg-slate-900 text-slate-400 pt-12 min-[880px]:pt-16 pb-8 px-6 min-[880px]:px-12 w-full font-sans">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col min-[880px]:flex-row justify-between items-center min-[880px]:items-start gap-8 min-[880px]:gap-12 mb-8 min-[880px]:mb-12">

                    {/* Logo Section */}
                    <div className="w-full min-[880px]:w-1/4 flex justify-center min-[880px]:justify-start">
                        <Link href="/" aria-label="Brand">
                            <div className="text-3xl font-bold tracking-tight text-white mb-2 min-[880px]:mb-4 text-center min-[880px]:text-left">
                                <span className="text-emphasis-orange">W</span>att{' '}
                                <span className="text-emphasis-orange">E</span>ducation
                            </div>
                        </Link>
                    </div>

                    {/* Expanded Navigation Menu - Desktop Only */}
                    <div className="hidden min-[880px]:flex gap-16 w-3/4 justify-end">
                        {/* Column 1: Navigate */}
                        <div className="flex flex-col gap-3">
                            <h4 className="text-white font-semibold text-lg mb-2">Navigate</h4>
                            <Link href="/" className="hover:text-white transition-colors">Home</Link>
                            <Link href="/why-we" className="hover:text-white transition-colors">Why WE</Link>
                            <Link href="/our-team" className="hover:text-white transition-colors">Our Team</Link>
                            <Link href="/timetable" className="hover:text-white transition-colors">Timetable</Link>
                            <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
                            <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
                        </div>

                        {/* Column 2: Courses */}
                        <div className="flex flex-col gap-3">
                            <h4 className="text-white font-semibold text-lg mb-2">Courses</h4>
                            <Link href="/courses/primary" className="hover:text-white transition-colors">Primary</Link>
                            <Link href="/courses/intermediate" className="hover:text-white transition-colors">Intermediate</Link>
                            <Link href="/courses/secondary" className="hover:text-white transition-colors">Secondary</Link>
                            <Link href="/courses/olympiad" className="hover:text-white transition-colors">Olympiad</Link>
                            <Link href="/courses/university" className="hover:text-white transition-colors">University</Link>
                        </div>

                        {/* Column 3: Legal */}
                        <div className="flex flex-col gap-3">
                            <h4 className="text-white font-semibold text-lg mb-2">Legal</h4>
                            <Link href="#" className="hover:text-white transition-colors opacity-50 cursor-not-allowed">Privacy Policy</Link>
                            <Link href="#" className="hover:text-white transition-colors opacity-50 cursor-not-allowed">Sitemap</Link>
                        </div>
                    </div>

                    {/* Mobile Navigation Menu */}
                    <div className="flex min-[880px]:hidden flex-col w-full text-center pb-6 border-b border-slate-700/50">
                        <div className="flex flex-col items-center w-full">
                            <button
                                onClick={() => setIsMobileCoursesOpen(!isMobileCoursesOpen)}
                                className={`flex items-center justify-between w-full text-white font-medium p-4 rounded-md transition-all ${isMobileCoursesOpen ? "bg-slate-800 shadow-inner" : "hover:bg-slate-800/50"}`}
                                aria-expanded={isMobileCoursesOpen}
                            >
                                <span className="text-lg">Courses</span>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={`w-5 h-5 transition-transform duration-300 ${isMobileCoursesOpen ? "rotate-180" : ""}`}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                                </svg>
                            </button>

                            <div className={`flex flex-col w-full overflow-hidden transition-all duration-300 ease-in-out ${isMobileCoursesOpen ? "max-h-[300px] opacity-100 mt-2" : "max-h-0 opacity-0"}`}>
                                <div className="bg-slate-800/30 rounded-md p-2 flex flex-col gap-1 w-full border border-slate-700/30">
                                    <Link href="/courses/primary" className="block w-full text-left px-4 py-3 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors text-base">Primary</Link>
                                    <Link href="/courses/intermediate" className="block w-full text-left px-4 py-3 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors text-base">Intermediate</Link>
                                    <Link href="/courses/secondary" className="block w-full text-left px-4 py-3 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors text-base">Secondary</Link>
                                    <Link href="/courses/olympiad" className="block w-full text-left px-4 py-3 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors text-base">Olympiad</Link>
                                    <Link href="/courses/university" className="block w-full text-left px-4 py-3 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors text-base">University</Link>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

                <div className="flex flex-col items-center gap-6 pt-4 min-[880px]:pt-8 border-t min-[880px]:border-t-slate-700 border-transparent text-sm w-full">
                    {/* Legal row above copyright on mobile, hidden on desktop (already in col 3) */}
                    <div className="flex min-[880px]:hidden flex-wrap justify-center items-center gap-4 text-xs">
                        <span className="font-semibold text-slate-300">Legal</span>
                        <div className="w-1 h-1 rounded-full bg-slate-600"></div>
                        <Link href="#" className="hover:text-white transition-colors opacity-50 cursor-not-allowed">Privacy Policy</Link>
                        <div className="w-1 h-1 rounded-full bg-slate-600"></div>
                        <Link href="#" className="hover:text-white transition-colors opacity-50 cursor-not-allowed">Sitemap</Link>
                    </div>

                    {/* Copyright Footer */}
                    <p className="text-center text-xs min-[880px]:text-sm">© {new Date().getFullYear()} Watt Education. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
