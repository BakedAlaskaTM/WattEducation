import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Timetable | Watt Education",
    description: "Class timetable and session periods",
};

export default function Timetable() {
    return (
        <div className="flex-1 w-full bg-slate-50">

            {/* Page Header */}
            <section className="bg-primary-blue text-white py-16 px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-interactive-blue/50 transform -skew-y-2 translate-y-8 scale-105" />
                <div className="relative max-w-7xl mx-auto z-10 text-center">
                    <h1 className="mb-4"><span className="text-emphasis-orange">Time</span>table</h1>
                    <p className="text-xl md:text-2xl text-light-blue max-w-2xl mx-auto">
                        Find the right time that suits your needs
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="section-vertical-padding px-6 md:px-12 max-w-5xl mx-auto">

                {/* Intro */}
                <div className="bg-white rounded-lg p-8 md:p-12 shadow-sm border border-slate-100 mb-12 text-center max-w-3xl mx-auto">
                    <p className="text-text-primary/90 text-xl leading-relaxed">
                        WE offer tuition from Monday to Sunday, between 4 PM and 7 PM.
                        Please refer to the timetable below or contact us to arrange a time that suits your needs.
                    </p>
                </div>

                {/* Timetable */}
                <div className="bg-white rounded-lg shadow-sm border border-slate-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-100 border-b-2 border-slate-200">
                                    <th className="py-4 px-6 font-semibold text-primary-blue w-1/4">Day</th>
                                    <th className="py-4 px-6 font-semibold text-primary-blue w-3/8">Period 1 (4:00 - 5:30 pm)</th>
                                    <th className="py-4 px-6 font-semibold text-primary-blue w-3/8">Period 2 (5:30 - 7:00 pm)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {/* Monday Block with rowSpan */}
                                <tr className="hover:bg-slate-50/50 transition-colors">
                                    <td className="py-4 px-6 font-semibold text-text-primary border-r border-slate-100 align-top" rowSpan={4}>Mon</td>
                                    <td className="py-4 px-6">Physics L3</td>
                                    <td className="py-4 px-6">Biology</td>
                                </tr>
                                <tr className="hover:bg-slate-50/50 transition-colors">
                                    <td className="py-4 px-6">Chemistry L2</td>
                                    <td className="py-4 px-6">Chemistry L3</td>
                                </tr>
                                <tr className="hover:bg-slate-50/50 transition-colors">
                                    <td className="py-4 px-6">English Y9</td>
                                    <td className="py-4 px-6">English L3</td>
                                </tr>
                                <tr className="hover:bg-slate-50/50 transition-colors">
                                    <td className="py-4 px-6">Mathematics IB</td>
                                    <td className="py-4 px-6">Mathematics L2</td>
                                </tr>

                                {/* Other Days */}
                                <tr className="hover:bg-slate-50/50 transition-colors">
                                    <td className="py-4 px-6 font-semibold text-text-primary border-r border-slate-100">Tue</td>
                                    <td className="py-4 px-6 text-slate-400 italic">--</td>
                                    <td className="py-4 px-6 text-slate-400 italic">--</td>
                                </tr>
                                <tr className="hover:bg-slate-50/50 transition-colors bg-slate-50/30">
                                    <td className="py-4 px-6 font-semibold text-text-primary border-r border-slate-100">Wed</td>
                                    <td className="py-4 px-6 text-slate-400 italic">--</td>
                                    <td className="py-4 px-6 text-slate-400 italic">--</td>
                                </tr>
                                <tr className="hover:bg-slate-50/50 transition-colors">
                                    <td className="py-4 px-6 font-semibold text-text-primary border-r border-slate-100">Thu</td>
                                    <td className="py-4 px-6 text-slate-400 italic">--</td>
                                    <td className="py-4 px-6 text-slate-400 italic">--</td>
                                </tr>
                                <tr className="hover:bg-slate-50/50 transition-colors bg-slate-50/30">
                                    <td className="py-4 px-6 font-semibold text-text-primary border-r border-slate-100">Fri</td>
                                    <td className="py-4 px-6 text-slate-400 italic">--</td>
                                    <td className="py-4 px-6 text-slate-400 italic">--</td>
                                </tr>
                                <tr className="hover:bg-slate-50/50 transition-colors">
                                    <td className="py-4 px-6 font-semibold text-text-primary border-r border-slate-100">Sat</td>
                                    <td className="py-4 px-6 text-slate-400 italic">--</td>
                                    <td className="py-4 px-6 text-slate-400 italic">--</td>
                                </tr>
                                <tr className="hover:bg-slate-50/50 transition-colors bg-slate-50/30">
                                    <td className="py-4 px-6 font-semibold text-text-primary border-r border-slate-100">Sun</td>
                                    <td className="py-4 px-6 text-slate-400 italic">--</td>
                                    <td className="py-4 px-6 text-slate-400 italic">--</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

            </section>

        </div>
    );
}
