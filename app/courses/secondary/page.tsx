import { Metadata } from "next";
import CourseSection from "@/components/CourseSection";

export const metadata: Metadata = {
    title: "Secondary Courses | Watt Education",
    description: "Secondary school tuition in English, Mathematics, and Sciences",
};

export default function SecondaryCourses() {
    const englishTopics = [
        "Basic grammar and syntax",
        "Advanced vocabulary building",
        "Writing techniques",
        "Literary analysis"
    ];

    const mathTopics = [
        "Geometry",
        "Trigonometry",
        "Probability",
        "Statistics",
        "Algebra",
        "Calculus"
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
                    <h1 className="mb-4">Secondary <span className="text-emphasis-orange">Courses</span></h1>
                    <p className="text-xl md:text-2xl text-light-blue max-w-2xl mx-auto">
                        Expert guidance for NCEA, CIE, IB, Scholarship, and Olympiad
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="section-vertical-padding px-6 md:px-12 max-w-7xl mx-auto">

                {/* Intro */}
                <div className="bg-white rounded-lg p-8 md:p-12 shadow-sm border border-slate-100 mb-12 text-center max-w-4xl mx-auto">
                    <h2 className="text-3xl font-bold tracking-tight text-primary-blue mb-4">
                        Specialized High School Tuition
                    </h2>
                    <p className="text-text-primary/90 text-lg leading-relaxed mb-4">
                        WE provide expert tuition for secondary students in English, Mathematics, Statistics, Biology, Chemistry, Physics and Earth Science. WE prepare students for NCEA, Cambridge International Education (CIE), IB (International Baccalaureate Diploma), Scholarship, International Olympiad.
                    </p>
                    <p className="text-text-primary/90 text-lg leading-relaxed">
                        Our teachers, with years of experience in New Zealand high schools, specialize in individual subject areas and offer expert guidance on internal assessments, assignments, and exam preparation.
                    </p>
                </div>

                {/* Subjects Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
                    <CourseSection
                        id="english"
                        subject="English"
                        intro="Mastery of English is vital for success in both school and exams. Our teachers provide valuable guidance and support for students who are facing challenges with the language, boosting their confidence and keeping them on track with their studies. Our teacher will identify the student's individual needs and create a course plan tailored to achieving the student's academic goals."
                        listTitle="WE cover a range of topics, including:"
                        items={englishTopics}
                    />

                    <CourseSection
                        id="mathematics"
                        subject="Mathematics"
                        intro="WE maths teachers equip students with the skills and discipline needed to excel in exams and assessments for NCEA, Cambridge (CIE), IB, Scholarship, and International Olympiad."
                        listTitle="Our teachers will cover the following areas of mathematics:"
                        items={mathTopics}
                    />

                    <CourseSection
                        id="science"
                        subject="Science"
                        intro="WE Science teachers are specialized and experienced in their subjects, with expertise in guiding students to excel in NCEA, IB, and CIE."
                        listTitle="Our teachers will cover the following areas of science:"
                        items={scienceTopics}
                    />
                </div>
            </section>

        </div>
    );
}
