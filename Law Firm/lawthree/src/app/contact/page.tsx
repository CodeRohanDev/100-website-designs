import Link from "next/link";
import Image from "next/image";

export default function Contact() {
    return (
        <div className="min-h-screen bg-black text-white">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center">
                <Image
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1920&q=80"
                    alt="Contact Us"
                    fill
                    className="object-cover opacity-30"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-transparent"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4">
                    <h1 className="text-6xl md:text-7xl font-bold mb-6 uppercase">
                        CONTACT <span className="text-red-600">US NOW</span>
                    </h1>
                    <p className="text-2xl max-w-3xl font-semibold uppercase">
                        24/7 EMERGENCY CRIMINAL DEFENSE - WE ANSWER IMMEDIATELY
                    </p>
                </div>
            </section>

            {/* Emergency Banner */}
            <section className="bg-red-600 py-8">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p className="text-3xl font-bold uppercase mb-2">
                        🚨 ARRESTED? CALL IMMEDIATELY 🚨
                    </p>
                    <a href="tel:5553456789" className="text-5xl font-bold hover:text-black transition">
                        (555) 345-6789
                    </a>
                </div>
            </section>

            {/* Contact Info & Form */}
            <section className="py-20 bg-zinc-900">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Information */}
                        <div>
                            <h2 className="text-4xl font-bold mb-8 uppercase">GET IN TOUCH</h2>

                            <div className="space-y-8">
                                <div className="bg-black p-8 border-l-4 border-red-600">
                                    <h3 className="text-2xl font-bold mb-4 text-red-600 uppercase">24/7 EMERGENCY LINE</h3>
                                    <a href="tel:5553456789" className="text-3xl font-bold hover:text-red-600 transition">
                                        (555) 345-6789
                                    </a>
                                    <p className="text-gray-300 mt-4 text-lg">
                                        Available 24 hours a day, 7 days a week, 365 days a year. We answer immediately for arrests and emergencies.
                                    </p>
                                </div>

                                <div className="bg-black p-8 border-l-4 border-red-600">
                                    <h3 className="text-2xl font-bold mb-4 text-red-600 uppercase">OFFICE LOCATION</h3>
                                    <p className="text-xl mb-2">Justice Defenders</p>
                                    <p className="text-gray-300 text-lg">789 Justice Boulevard</p>
                                    <p className="text-gray-300 text-lg">Chicago, IL 60601</p>
                                </div>

                                <div className="bg-black p-8 border-l-4 border-red-600">
                                    <h3 className="text-2xl font-bold mb-4 text-red-600 uppercase">EMAIL</h3>
                                    <a href="mailto:defense@justicedefenders.com" className="text-xl hover:text-red-600 transition">
                                        defense@justicedefenders.com
                                    </a>
                                    <p className="text-gray-300 mt-4 text-lg">
                                        We respond to emails within 1 hour during business hours.
                                    </p>
                                </div>

                                <div className="bg-black p-8 border-l-4 border-red-600">
                                    <h3 className="text-2xl font-bold mb-4 text-red-600 uppercase">OFFICE HOURS</h3>
                                    <div className="text-gray-300 space-y-2 text-lg">
                                        <p><span className="text-white font-bold">Monday - Friday:</span> 8:00 AM - 6:00 PM</p>
                                        <p><span className="text-white font-bold">Saturday:</span> 9:00 AM - 3:00 PM</p>
                                        <p><span className="text-white font-bold">Sunday:</span> By Appointment</p>
                                        <p className="text-red-600 font-bold mt-4">EMERGENCY LINE: 24/7/365</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-black p-10 border-l-4 border-red-600">
                            <h2 className="text-4xl font-bold mb-8 uppercase">REQUEST CONSULTATION</h2>
                            <form className="space-y-6">
                                <div>
                                    <label className="block text-sm font-bold mb-2 uppercase tracking-wide">Full Name *</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 bg-zinc-900 border-2 border-gray-700 focus:border-red-600 outline-none text-white"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 uppercase tracking-wide">Phone Number *</label>
                                    <input
                                        type="tel"
                                        className="w-full px-4 py-3 bg-zinc-900 border-2 border-gray-700 focus:border-red-600 outline-none text-white"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 uppercase tracking-wide">Email *</label>
                                    <input
                                        type="email"
                                        className="w-full px-4 py-3 bg-zinc-900 border-2 border-gray-700 focus:border-red-600 outline-none text-white"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 uppercase tracking-wide">Type of Case *</label>
                                    <select className="w-full px-4 py-3 bg-zinc-900 border-2 border-gray-700 focus:border-red-600 outline-none text-white">
                                        <option>Select Case Type</option>
                                        <option>DUI / DWI</option>
                                        <option>Drug Crimes</option>
                                        <option>Assault & Battery</option>
                                        <option>Theft & Burglary</option>
                                        <option>White Collar Crime</option>
                                        <option>Domestic Violence</option>
                                        <option>Weapons Charges</option>
                                        <option>Sex Crimes</option>
                                        <option>Homicide</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 uppercase tracking-wide">Case Details *</label>
                                    <textarea
                                        rows={6}
                                        className="w-full px-4 py-3 bg-zinc-900 border-2 border-gray-700 focus:border-red-600 outline-none text-white"
                                        placeholder="Briefly describe your situation..."
                                        required
                                    ></textarea>
                                </div>
                                <div className="bg-zinc-900 p-4 border-l-4 border-red-600">
                                    <p className="text-sm text-gray-300">
                                        <span className="text-red-600 font-bold">CONFIDENTIAL:</span> All communications are protected by attorney-client privilege.
                                    </p>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-red-600 text-white px-8 py-4 font-bold hover:bg-red-700 transition uppercase text-lg tracking-wide"
                                >
                                    SUBMIT REQUEST
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Contact Us */}
            <section className="py-20 bg-black">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-bold mb-4 uppercase">WHY CALL US IMMEDIATELY</h2>
                        <div className="w-32 h-1 bg-red-600 mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "TIME IS CRITICAL",
                                desc: "The first 48 hours after arrest are crucial. Evidence can be lost, witnesses disappear, and your rights can be violated. Call us immediately."
                            },
                            {
                                title: "PROTECT YOUR RIGHTS",
                                desc: "Police will try to get you to talk without a lawyer. Don't say anything until we arrive. We'll protect your constitutional rights from the start."
                            },
                            {
                                title: "IMMEDIATE ACTION",
                                desc: "We respond within minutes to arrests. We'll be at the police station, jail, or courthouse to secure your release and start building your defense."
                            }
                        ].map((reason, i) => (
                            <div key={i} className="bg-zinc-900 p-8 border-l-4 border-red-600">
                                <h3 className="text-2xl font-bold mb-4 text-red-600 uppercase">{reason.title}</h3>
                                <p className="text-gray-300 leading-relaxed text-lg">{reason.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="py-20 bg-zinc-900">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-5xl font-bold mb-4 uppercase">VISIT OUR OFFICE</h2>
                        <div className="w-32 h-1 bg-red-600 mx-auto mb-4"></div>
                        <p className="text-xl text-gray-300">789 Justice Boulevard, Chicago, IL 60601</p>
                    </div>
                    <div className="bg-black p-4 border-4 border-red-600">
                        <div className="aspect-video bg-zinc-800 flex items-center justify-center">
                            <p className="text-gray-500 text-xl uppercase">Map Placeholder</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-20 bg-red-600">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-6xl font-bold mb-6 uppercase">DON'T WAIT. CALL NOW.</h2>
                    <p className="text-2xl mb-10 uppercase font-semibold">
                        EVERY MINUTE COUNTS WHEN YOU'RE FACING CRIMINAL CHARGES
                    </p>
                    <a href="tel:5553456789" className="inline-block bg-black text-white px-16 py-6 font-bold hover:bg-zinc-900 transition uppercase text-3xl">
                        (555) 345-6789
                    </a>
                </div>
            </section>
        </div>
    );
}
