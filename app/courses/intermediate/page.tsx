import { Metadata } from "next";
import CourseSection from "@/components/CourseSection";

export const metadata: Metadata = {
    title: "Intermediate Courses | Watt Education",
    description: "Intermediate school tuition in English, Mathematics and Science",
};

export default function IntermediateCourses() {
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

    const scienceTopics = [
        "Chemistry",
        "Physics",
        "Biology",
        "Earth Science"
    ];

    return (
        <div className="flex-1 w-full bg-slate-50">

            {/* Page Header */}
            <section className="bg-primary-blue text-white py-16 px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-interactive-blue/50 transform -skew-y-2 translate-y-8 scale-105" />
                <div className="relative max-w-7xl mx-auto z-10 text-center">
                    <h1 className="mb-4">Intermediate <span className="text-emphasis-orange">Courses</span></h1>
                    <p className="text-xl md:text-2xl text-light-blue max-w-2xl mx-auto">
                        Preparing students confidently and successfully for secondary school
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="section-vertical-padding px-6 md:px-12 max-w-7xl mx-auto">

                {/* Intro */}
                <div className="bg-white rounded-lg p-8 md:p-12 shadow-sm border border-slate-100 mb-12 text-center max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold tracking-tight text-primary-blue mb-4">
                        Expert Tuition for Year 7 & 8
                    </h2>
                    <p className="text-text-primary/90 text-lg leading-relaxed">
                        WE provide expert tuition for Year 7 and 8 students in English, Mathematics and Science. WE aim to build each student's self-esteem around education so they can progress confidently and successfully on to secondary school.
                    </p>
                </div>

                {/* Subjects Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
                    <CourseSection
                        subject="English"
                        intro="WE offer tutoring across the complete literacy curriculum for intermediate school levels. Our teachers start with an assessment to identify areas for improvement, helping your child succeed."
                        listTitle="WE can help with:"
                        items={englishTopics}
                    />

                    <CourseSection
                        subject="Mathematics"
                        intro="After an initial assessment, WE teachers will create a learning plan that will maximize your child's enjoyment of Math."
                        listTitle="Our teachers will cover the following areas of mathematics:"
                        items={mathTopics}
                    />

                    <CourseSection
                        subject="Science"
                        intro="WE believe students do best with teachers who are experts in specific areas of science. Our teachers have many years of experience in New Zealand high schools and understand the transition from intermediate to secondary school."
                        items={scienceTopics}
                    />
                </div>
            </section>

        </div>
    );
}
