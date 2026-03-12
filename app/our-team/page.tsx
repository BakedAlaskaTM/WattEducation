"use client";

import { Metadata } from "next";



export default function OurTeam() {
    const teamMembers = [
        {
            name: "Ben Jamnani",
            subject: "Physics & Maths (NCEA, CIE, IB, Physics Scholarship)",
            description: (
                <>
                    <p className="mb-4">
                        Ben holds a master’s degree in physics and urban planning and brings over 25 years of teaching experience at high schools in both Iran and New Zealand.
                    </p>
                    <p>
                        He currently teaches at Westlake Boys High School in Auckland. Ben is committed to helping students excel in Maths and Physics, while also providing guidance on creating effective study plans for exam preparation.
                    </p>
                </>
            ),
            image: "/images/ben-jamnani.png", // This is currently a broken link but will be fixed when the real image is added
            fallbackInitials: "BJ" // In case the image doesn't load
        }
        // Add more team members here as needed
    ];

    return (
        <div className="flex-1 w-full bg-slate-50">

            {/* Page Header */}
            <section className="bg-primary-blue text-white py-16 px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-interactive-blue/50 transform -skew-y-2 translate-y-8 scale-105" />
                <div className="relative max-w-7xl mx-auto z-10 text-center">
                    <h1 className="mb-4">Our <span className="text-emphasis-orange">Team</span></h1>
                    <p className="text-xl md:text-2xl text-light-blue max-w-2xl mx-auto">
                        Meet our amazing team of real experienced teachers
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="section-vertical-padding px-6 md:px-12 max-w-4xl mx-auto">

                <div className="flex flex-col gap-12">
                    {teamMembers.map((member, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-lg overflow-hidden shadow-sm border border-slate-100 flex flex-col md:flex-row transition-shadow duration-300 hover:shadow-lg"
                        >
                            {/* Image Section */}
                            <div className="w-full md:w-1/3 bg-light-slate relative min-h-[300px] md:min-h-full flex items-center justify-center">
                                {/* Fallback pattern/color with initials since image might not exist yet */}
                                <div className="absolute inset-0 bg-gradient-to-br from-light-blue to-interactive-blue/20 flex flex-col items-center justify-center text-primary-blue">
                                    <span className="text-6xl font-bold opacity-20 tracking-tighter">{member.fallbackInitials}</span>
                                    <span className="text-sm font-medium mt-4 text-interactive-blue opacity-80">Photo Unavailable</span>
                                </div>

                                {/* Actual Image (will cover the fallback when loaded successfully) */}
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="absolute inset-0 w-full h-full object-cover z-10"
                                    onError={(e) => {
                                        // Hide the broken image icon if the image fails to load
                                        (e.target as HTMLImageElement).style.display = 'none';
                                    }}
                                />
                            </div>

                            {/* Text Section */}
                            <div className="w-full md:w-2/3 p-8 md:p-10 flex flex-col justify-center">
                                <h2 className="text-3xl font-bold text-primary-blue mb-2">
                                    {member.name}
                                </h2>

                                <div className="inline-flex items-center gap-2 text-emphasis-orange font-semibold mb-6 bg-orange-50 px-4 py-2 rounded-lg w-max">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                                    </svg>
                                    {member.subject}
                                </div>

                                <div className="text-text-primary/90 leading-relaxed text-lg">
                                    {member.description}
                                </div>
                            </div>

                        </div>
                    ))}
                </div>

            </section>

        </div>
    );
}
