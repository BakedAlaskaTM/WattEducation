import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Why WE | Watt Education",
    description: "What makes Watt Education unique",
};

export default function WhyWE() {
    const features = [
        {
            title: "Inspirational teachers",
            description: "Our teachers are experts in their fields with real classroom teaching experience.",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5" />
                </svg>
            )
        },
        {
            title: "All-in-one, high-quality learning resources",
            description: "Written by academics and education researchers, helping you save time and get ahead of your peers with high-quality content and hundreds of exam-style questions.",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                </svg>
            )
        },
        {
            title: "Great learning environment",
            description: "Study in an environment with academically motivated students who share a common ambition to improve their school marks and achieve their goals.",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
                </svg>
            )
        },
        {
            title: "Proven results",
            description: "Across English, Maths, and Science, our courses are built with students' learning at the core, integrating how they learn into all teaching methods and resources.",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
                </svg>
            )
        }
    ];

    return (
        <div className="flex-1 w-full bg-slate-50">

            {/* Page Header */}
            <section className="bg-primary-blue text-white py-16 px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-interactive-blue/50 transform -skew-y-2 translate-y-8 scale-105" />
                <div className="relative max-w-7xl mx-auto z-10 text-center">
                    <h1 className="mb-4">Why <span className="text-emphasis-orange">W</span>E</h1>
                    <p className="text-xl md:text-2xl text-light-blue max-w-2xl mx-auto">
                        What makes Watt Education unique
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="section-vertical-padding px-6 md:px-12 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {features.map((feature, index) => (
                        <Link
                            href="#"
                            key={index}
                            className="group bg-white rounded-lg p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 hover:border-interactive-blue/30 transition-all duration-300 flex flex-col items-start gap-6"
                        >
                            <div className="bg-light-blue text-interactive-blue p-4 rounded-md group-hover:bg-interactive-blue group-hover:text-white transition-colors duration-300">
                                {feature.icon}
                            </div>
                            <div>
                                <h3 className="text-primary-blue mb-3 group-hover:text-interactive-blue transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="text-text-primary/80 leading-relaxed text-lg">
                                    {feature.description}
                                </p>
                            </div>

                            <div className="mt-auto pt-4 flex items-center text-interactive-blue font-semibold group-hover:text-emphasis-orange transition-colors">
                                Learn more
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                                </svg>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

        </div>
    );
}
