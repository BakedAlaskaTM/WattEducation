"use client";

import { useState, useEffect, useCallback } from "react";
import Head from "next/head";

const slogons = [
  "Experienced Teachers",
  "Comprehensive Resources",
  "Small Class Sizes",
  "Track Learning Progress",
  "Theory Lesson Videos",
  "Proven Results",
  "Study Online & Face-to-Face"
];

function HeroBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slogons.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [prefersReducedMotion, isPaused]);

  return (
    <section
      className="relative w-full h-[60vh] md:h-[80vh] bg-slate-200 overflow-hidden flex items-center justify-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      aria-label="Hero Banner"
      tabIndex={0}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/home-banner.svg"
          alt="Students learning"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary-blue/60 mix-blend-multiply" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 w-full max-w-[90vw] md:max-w-[75vw] lg:max-w-5xl mx-auto">
        <div className="h-40 md:h-48 flex items-center justify-center relative w-full">
          {slogons.map((slogan, index) => (
            <h1
              key={index}
              className={`absolute w-full text-white transition-opacity duration-1000 ease-in-out ${index === currentIndex ? "opacity-100" : "opacity-0"
                }`}
              aria-hidden={index !== currentIndex}
            >
              {slogan}
            </h1>
          ))}
        </div>
      </div>

      {/* Pause/Play Control for Accessibility */}
      {!prefersReducedMotion && (
        <button
          onClick={() => setIsPaused(!isPaused)}
          className="absolute bottom-6 right-6 bg-white/20 hover:bg-white/40 text-white rounded-full p-3 transition border border-white/40 backdrop-blur-sm"
          aria-label={isPaused ? "Play animation" : "Pause animation"}
        >
          {isPaused ? (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
            </svg>
          )}
        </button>
      )}
    </section>
  );
}

export default function Home() {
  return (
    <div className="flex flex-col font-sans">

      <main className="flex-1">
        <HeroBanner />

        {/* Section 1 */}
        <section className="section-vertical-padding px-6 md:px-12 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 w-full order-2 md:order-1">
              <div className="bg-light-slate aspect-4/3 rounded-md overflow-hidden shadow-md">
                <img src="/images/content-1.svg" alt="Teachers helping students" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="flex-1 order-1 md:order-2">
              <h2 className="mb-6 text-primary-blue">Expert Teachers</h2>
              <p className="text-lg md:text-xl text-text-primary leading-relaxed">
                We believe students do best with teachers who are experts in specific fields. Our teachers are fully qualified professionals with many years of experience teaching their specific subjects at the best schools in NZ & overseas.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2 */}
        <section className="section-vertical-padding px-6 md:px-12 bg-light-slate">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <h2 className="mb-6 text-primary-blue">
                <span className="text-emphasis-orange">W</span><span className="text-emphasis-orange">E</span> offer:
              </h2>
              <ul className="space-y-4 text-base md:text-lg text-text-primary">
                <li className="flex items-start">
                  <span className="text-emphasis-orange mr-3 leading-tight mt-1">•</span>
                  <span>Tuition in English, Mathematics, Chemistry, Biology, Physics, Earth Science</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emphasis-orange mr-3 leading-tight mt-1">•</span>
                  <span>Tuition for students from Year 6 to 13 as well as for first year university students</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emphasis-orange mr-3 leading-tight mt-1">•</span>
                  <span>Small groups (maximum 5 students) or one-on-one tuition</span>
                </li>
                <li className="flex items-start">
                  <span className="text-emphasis-orange mr-3 leading-tight mt-1">•</span>
                  <span>Face-to-face or online classes</span>
                </li>
              </ul>
            </div>
            <div className="flex-1 w-full">
              <div className="bg-white aspect-4/3 rounded-md overflow-hidden shadow-md">
                <img src="/images/content-2.svg" alt="Online and face to face learning" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section className="section-vertical-padding px-6 md:px-12 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 w-full order-2 md:order-1">
              <div className="bg-light-slate aspect-4/3 rounded-md overflow-hidden shadow-md">
                <img src="/images/content-3.svg" alt="Customized lesson planning" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="flex-1 order-1 md:order-2">
              <h2 className="mb-6 text-primary-blue">Tailored Learning</h2>
              <ul className="space-y-4 text-base md:text-lg text-text-primary">
                <li className="flex items-start">
                  <span className="text-primary-blue mr-3 leading-tight mt-1">✓</span>
                  <span>Customized lesson plans that meet each child’s unique needs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-3 leading-tight mt-1">✓</span>
                  <span>Preparation for NCEA, Cambridge (CIE), IB, Scholarship, International Olympiad, etc.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-3 leading-tight mt-1">✓</span>
                  <span>Special holiday classes based on students' needs</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-blue mr-3 leading-tight mt-1">✓</span>
                  <span>Teacher support when needed</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 4 */}
        <section className="section-vertical-padding px-6 md:px-12 bg-primary-blue text-white">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1">
              <h2 className="mb-6 text-white text-3xl font-bold">Stay Informed</h2>
              <p className="text-lg md:text-xl leading-relaxed text-light-blue mb-6">
                We provide regular updates to keep you informed about your child's progress. We also offer weekly homework planning.
              </p>
              <button className="btn-primary">
                Contact Us
              </button>
            </div>
            <div className="flex-1 w-full">
              <div className="bg-white/10 aspect-4/3 rounded-md overflow-hidden shadow-lg border border-white/20">
                <img src="/images/content-4.svg" alt="Progress tracking" className="w-full h-full object-cover opacity-90" />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
