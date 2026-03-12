import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact | Watt Education",
    description: "Get in touch with Watt Education",
};

export default function Contact() {
    const contactMethods = [
        {
            label: "Phone",
            value: "021 111 4477",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-2.896-1.596-5.48-4.08-7.074-6.996l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                </svg>
            )
        },
        {
            label: "Location",
            value: "66A Beach Haven",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
            )
        },
        {
            label: "Availability",
            value: "Monday - Sunday 10am - 7pm",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
            )
        },
        {
            label: "Email",
            value: "Watte@education.co.nz",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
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
                    <h1 className="mb-4">Get in <span className="text-emphasis-orange">Touch</span></h1>
                    <p className="text-xl md:text-2xl text-light-blue max-w-2xl mx-auto">
                        We'd love to hear from you
                    </p>
                </div>
            </section>

            {/* Main Content */}
            <section className="section-vertical-padding px-6 md:px-12 max-w-7xl mx-auto">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-start">

                    {/* Contact Methods Panel */}
                    <div className="bg-primary-blue rounded-lg p-8 md:p-12 shadow-lg text-white">
                        <h2 className="text-3xl font-bold mb-8 text-white">Contact Information</h2>

                        <div className="flex flex-col gap-8">
                            {contactMethods.map((method, index) => (
                                <div key={index} className="flex items-start gap-4">
                                    <div className="bg-white/10 p-3 rounded-md shrink-0 text-emphasis-orange">
                                        {method.icon}
                                    </div>
                                    <div>
                                        <h4 className="text-light-blue text-sm uppercase tracking-wider font-semibold mb-1">{method.label}</h4>
                                        <p className="text-lg text-white font-medium">{method.value}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-12 p-6 bg-white/5 rounded-md border border-white/10">
                            <p className="text-light-blue italic leading-relaxed">
                                "We provide regular updates to keep you informed about your child's progress. We also offer weekly homework planning."
                            </p>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white rounded-lg p-8 md:p-12 shadow-sm border border-slate-100">
                        <div className="mb-8">
                            <h2 className="text-3xl font-bold text-primary-blue mb-4">Send us a message</h2>
                            <p className="text-text-primary/80 text-lg">
                                Thank you for your interest in Watt Education (WE). Please fill out the enquiry form below and WE will be in touch.
                            </p>
                        </div>

                        <form className="flex flex-col gap-6" action="#" method="POST">

                            <div className="flex flex-col gap-2">
                                <label htmlFor="name" className="text-sm font-semibold text-text-primary">Name <span className="text-emphasis-orange">*</span></label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    required
                                    className="w-full px-4 py-3 rounded-md border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-interactive-blue/50 focus:border-interactive-blue transition-all"
                                    placeholder="Your full name"
                                />
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="email" className="text-sm font-semibold text-text-primary">Email <span className="text-emphasis-orange">*</span></label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    required
                                    className="w-full px-4 py-3 rounded-md border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-interactive-blue/50 focus:border-interactive-blue transition-all"
                                    placeholder="Your email address"
                                />
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="phone" className="text-sm font-semibold text-text-primary">Phone Number <span className="text-emphasis-orange">*</span></label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    required
                                    className="w-full px-4 py-3 rounded-md border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-interactive-blue/50 focus:border-interactive-blue transition-all"
                                    placeholder="Your contact number"
                                />
                            </div>

                            <div className="flex flex-col gap-2">
                                <label htmlFor="enquiry" className="text-sm font-semibold text-text-primary">Enquiring for... <span className="text-emphasis-orange">*</span></label>
                                <textarea
                                    id="enquiry"
                                    name="enquiry"
                                    rows={5}
                                    required
                                    className="w-full px-4 py-3 rounded-md border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-interactive-blue/50 focus:border-interactive-blue transition-all resize-none"
                                    placeholder="How can we help you?"
                                ></textarea>
                            </div>

                            <button type="submit" className="btn-primary mt-2 w-full py-4 text-lg">
                                Send Message
                            </button>
                        </form>
                    </div>

                </div>
            </section>

        </div>
    );
}
