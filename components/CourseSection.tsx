"use client";

interface CourseSectionProps {
    id?: string;
    subject: string;
    intro: string;
    listTitle?: string;
    items: string[];
}

export default function CourseSection({ id, subject, intro, listTitle, items }: CourseSectionProps) {
    return (
        <div id={id} className="bg-white rounded-lg p-8 shadow-sm border border-slate-100 flex flex-col gap-6 h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-interactive-blue/30 scroll-mt-24">
            <div className="flex items-center gap-4 border-b border-light-slate pb-4">
                <div className="bg-light-blue text-interactive-blue p-3 rounded-md shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
                    </svg>
                </div>
                <h2 className="text-2xl font-bold tracking-tight text-primary-blue mb-0">
                    {subject}
                </h2>
            </div>

            <p className="text-text-primary/90 leading-relaxed">
                {intro}
            </p>

            {items.length > 0 && (
                <div className="bg-slate-50/50 rounded-md p-6 mt-auto">
                    {listTitle && <h4 className="mb-4 text-interactive-blue font-semibold">{listTitle}</h4>}
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-6 text-text-primary">
                        {items.map((item, index) => (
                            <li key={index} className="flex items-start">
                                <span className="text-emphasis-orange mr-3 leading-tight mt-1 shrink-0">•</span>
                                <span className="text-sm md:text-base">{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}
