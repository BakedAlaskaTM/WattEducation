import { Metadata } from "next";
import CourseSection from "@/components/CourseSection";

export const metadata: Metadata = {
    title: "Primary Courses | Watt Education",
    description: "Primary school tuition in English and Mathematics",
};

export default function PrimaryCourses() {
    const englishTopics = [
        "Reading",
        "Comprehension",
        "Writing",
        "Spelling",
        "Grammar",
        "Vocabulary",
        "Speeches",
        "Essay writing",
        "English as a second language"
    ];

    const mathTopics = [
        "Basic facts",
        "Times-tables",
        "Problem-solving",
        "Fractions",
        "Decimals and rounding",
        "Percentages",
        "Measurement",
        "Basic Algebra",
        "Geometry",
        "Probability",
        "Statistics"
    ];

    return (
        <div className="flex-1 w-full bg-slate-50">

            {/* Page Header */}
            <section className="bg-primary-blue text-white py-16 px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-interactive-blue/50 transform -skew-y-2 translate-y-8 scale-105" />
                <div className="relative max-w-7xl mx-auto z-10 text-center">
                    <h1 className="mb-4">Primary <span className="text-emphasis-orange">Courses</span></h1>
                    <p className="text-xl md:text-2xl text-light-blue max-w-2xl mx-auto">
                        Building strong foundations in English and Mathematics
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="section-vertical-padding px-6 md:px-12 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                    <CourseSection
                        subject="English"
                        intro="WE offer tutoring across the complete literacy curriculum for primary school levels. Our teachers start with an assessment to identify areas for improvement, helping your child succeed."
                        listTitle="WE can help with:"
                        items={englishTopics}
                    />

                    <CourseSection
                        subject="Mathematics"
                        intro="After an initial assessment, WE teachers will create a learning plan that will maximize your child's enjoyment of Math."
                        listTitle="Our teachers will cover the following areas of mathematics:"
                        items={mathTopics}
                    />
                </div>
            </section>

        </div>
    );
}
