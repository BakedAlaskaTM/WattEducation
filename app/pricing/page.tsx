import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Pricing | Watt Education",
    description: "Tuition fees and pricing details",
};

interface PricingTableProps {
    title: string;
    data: {
        group: string;
        primary: string;
        intermediate: string;
        secondary: string;
        scholarship: string;
    }[];
}

function PricingTable({ title, data }: PricingTableProps) {
    return (
        <div className="mb-12 last:mb-0">
            <h3 className="text-2xl font-bold text-primary-blue mb-6 px-2">{title}</h3>
            <div className="bg-white rounded-lg shadow-sm border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[600px]">
                        <thead>
                            <tr className="bg-slate-100 border-b-2 border-slate-200">
                                <th className="py-4 px-6 font-semibold text-primary-blue w-[28%]">Group Size</th>
                                <th className="py-4 px-6 font-semibold text-interactive-blue w-[18%]">Primary</th>
                                <th className="py-4 px-6 font-semibold text-interactive-blue w-[18%]">Intermediate</th>
                                <th className="py-4 px-6 font-semibold text-interactive-blue w-[18%]">Secondary</th>
                                <th className="py-4 px-6 font-semibold text-interactive-blue w-[18%]">Scholarship</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {data.map((row, index) => (
                                <tr key={index} className="hover:bg-slate-50/50 transition-colors">
                                    <td className="py-4 px-6 font-medium text-text-primary border-r border-slate-100">{row.group}</td>
                                    <td className="py-4 px-6 text-text-primary/90">{row.primary}</td>
                                    <td className="py-4 px-6 text-text-primary/90">{row.intermediate}</td>
                                    <td className="py-4 px-6 text-text-primary/90">{row.secondary}</td>
                                    <td className="py-4 px-6 text-text-primary/90">{row.scholarship}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default function Pricing() {
    const oneSubjectData = [
        { group: "Private (1 to 1)", primary: "$100", intermediate: "$110", secondary: "$130", scholarship: "$150" },
        { group: "Group of 2 students", primary: "$60", intermediate: "$70", secondary: "$100", scholarship: "$110" },
        { group: "Group of 3 students", primary: "$45", intermediate: "$50", secondary: "$80", scholarship: "$90" },
        { group: "Group of 4-5 students", primary: "$35", intermediate: "$40", secondary: "$60", scholarship: "$70" },
    ];

    const twoSubjectsData = [
        { group: "Private (1 to 1)", primary: "$90", intermediate: "$100", secondary: "$120", scholarship: "$140" },
        { group: "Group of 2 students", primary: "$50", intermediate: "$60", secondary: "$90", scholarship: "$100" },
        { group: "Group of 3 students", primary: "$35", intermediate: "$40", secondary: "$70", scholarship: "$80" },
        { group: "Group of 4-5 students", primary: "$30", intermediate: "$30", secondary: "$50", scholarship: "$60" },
    ];

    const moreSubjectsData = [
        { group: "Private (1 to 1)", primary: "$80", intermediate: "$90", secondary: "$110", scholarship: "$130" },
        { group: "Group of 2 students", primary: "$40", intermediate: "$50", secondary: "$80", scholarship: "$90" },
        { group: "Group of 3 students", primary: "$30", intermediate: "$30", secondary: "$60", scholarship: "$70" },
        { group: "Group of 4-5 students", primary: "$25", intermediate: "$25", secondary: "$40", scholarship: "$50" },
    ];

    return (
        <div className="flex-1 w-full bg-slate-50">

            {/* Page Header */}
            <section className="bg-primary-blue text-white py-16 px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-interactive-blue/50 transform -skew-y-2 translate-y-8 scale-105" />
                <div className="relative max-w-7xl mx-auto z-10 text-center">
                    <h1 className="mb-4"><span className="text-emphasis-orange">Pri</span>cing</h1>
                    <p className="text-xl md:text-2xl text-light-blue max-w-2xl mx-auto">
                        Transparent tuition fees based on group size and subjects
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="section-vertical-padding px-6 md:px-12 max-w-5xl mx-auto">

                {/* Intro */}
                <div className="bg-white rounded-lg p-8 md:p-10 shadow-sm border border-slate-100 mb-12 flex items-start gap-4 flex-col md:flex-row">
                    <div className="bg-light-blue text-interactive-blue p-3 rounded-md shrink-0 mt-1 hidden md:block">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-text-primary/90 text-lg leading-relaxed">
                            Our fees depend on group size and number of subjects.
                            If you choose more than one subject, the tuition fee will change as shown in the tables below.
                        </p>
                        <p className="text-text-primary/70 text-sm mt-3 flex items-center gap-1.5">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                                <path strokeLinecap="round" strokeLinejoin="round" d="m11.25 11.25.041-.02a.75.75 0 0 1 1.063.852l-.708 2.836a.75.75 0 0 0 1.063.853l.041-.021M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9-3.75h.008v.008H12V8.25Z" />
                            </svg>
                            All prices shown are per subject.
                        </p>
                    </div>
                </div>

                {/* Tables */}
                <PricingTable title="One Subject" data={oneSubjectData} />
                <PricingTable title="Two Subjects (Per Subject)" data={twoSubjectsData} />
                <PricingTable title="More Than Two Subjects (Per Subject)" data={moreSubjectsData} />

            </section>

        </div>
    );
}
