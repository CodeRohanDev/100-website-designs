import Image from "next/image";

export default function Contact() {
    return (
        <div className="min-h-screen bg-gray-50 pt-20">
            {/* Hero */}
            <section className="relative h-96 flex items-center bg-gray-900">
                <Image src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80" alt="Contact" fill className="object-cover opacity-30" />
                <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-bold text-white mb-4">Contact <span className="text-emerald-500">Us</span></h1>
                    <p className="text-xl text-gray-300">Let's discuss your commercial real estate investment goals</p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div className="bg-white p-10 rounded-lg shadow-xl border-2 border-emerald-500">
                            <h2 className="text-4xl font-bold mb-6 text-gray-900">Schedule a Consultation</h2>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold mb-2 text-gray-700">First Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-emerald-500" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold mb-2 text-gray-700">Last Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-emerald-500" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Email</label>
                                    <input type="email" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-emerald-500" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Phone</label>
                                    <input type="tel" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-emerald-500" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Investment Interest</label>
                                    <select className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-emerald-500">
                                        <option>Office Buildings</option>
                                        <option>Retail Centers</option>
                                        <option>Industrial/Warehouse</option>
                                        <option>Multifamily</option>
                                        <option>Mixed-Use</option>
                                        <option>Portfolio Diversification</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Investment Range</label>
                                    <select className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-emerald-500">
                                        <option>$5M - $10M</option>
                                        <option>$10M - $25M</option>
                                        <option>$25M - $50M</option>
                                        <option>$50M+</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Message</label>
                                    <textarea rows={4} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-emerald-500"></textarea>
                                </div>
                                <button type="submit" className="w-full bg-emerald-500 text-gray-900 px-8 py-4 rounded-lg hover:bg-emerald-600 transition font-bold text-lg">
                                    SUBMIT INQUIRY
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <div className="bg-gray-900 p-10 rounded-lg shadow-xl mb-8 border-2 border-emerald-500">
                                <h3 className="text-3xl font-bold mb-6 text-emerald-500">Get In Touch</h3>
                                <div className="space-y-6 text-gray-300">
                                    <div className="flex items-start">
                                        <span className="text-3xl mr-4">📍</span>
                                        <div>
                                            <div className="font-bold text-white mb-1">Office Location</div>
                                            <div>123 Wall Street, Suite 4500</div>
                                            <div>New York, NY 10005</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <span className="text-3xl mr-4">📞</span>
                                        <div>
                                            <div className="font-bold text-white mb-1">Phone</div>
                                            <div>+1 (555) INVEST-1</div>
                                            <div>+1 (555) 468-3781</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <span className="text-3xl mr-4">✉️</span>
                                        <div>
                                            <div className="font-bold text-white mb-1">Email</div>
                                            <div>invest@capitalinvestments.com</div>
                                            <div>info@capitalinvestments.com</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <span className="text-3xl mr-4">🕐</span>
                                        <div>
                                            <div className="font-bold text-white mb-1">Business Hours</div>
                                            <div>Monday - Friday: 8:00 AM - 6:00 PM EST</div>
                                            <div>Saturday: By Appointment</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white p-10 rounded-lg shadow-xl border-2 border-gray-200">
                                <h3 className="text-3xl font-bold mb-6 text-gray-900">Why Choose Us</h3>
                                <ul className="space-y-4">
                                    {[
                                        "25+ years of commercial real estate expertise",
                                        "$2.5B+ in assets under management",
                                        "8.5% average annual ROI",
                                        "150+ properties in prime markets",
                                        "Full-service investment management",
                                        "Institutional-grade due diligence"
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-start">
                                            <span className="text-emerald-500 mr-3 text-xl">✓</span>
                                            <span className="text-gray-700">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="py-20 bg-gray-900">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-5xl font-bold mb-4 text-emerald-500">Our Markets</h2>
                        <p className="text-xl text-gray-400">Strategic presence in major metropolitan areas</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {[
                            { city: "New York", office: "Main HQ" },
                            { city: "San Francisco", office: "West Coast" },
                            { city: "Chicago", office: "Midwest" },
                            { city: "Los Angeles", office: "Southern CA" },
                            { city: "Boston", office: "Northeast" },
                            { city: "Seattle", office: "Pacific NW" }
                        ].map((location, i) => (
                            <div key={i} className="bg-gray-800 p-6 rounded-lg border-2 border-emerald-500 text-center">
                                <div className="text-3xl mb-2">📍</div>
                                <div className="text-xl font-bold text-white mb-1">{location.city}</div>
                                <div className="text-emerald-500">{location.office}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-emerald-500">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-bold text-gray-900 mb-6">Ready to Invest?</h2>
                    <p className="text-xl text-gray-800 mb-8">Our investment team is standing by to discuss opportunities</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="tel:+15554683781" className="bg-gray-900 text-emerald-500 px-10 py-4 font-bold hover:bg-gray-800 transition">
                            📞 CALL NOW
                        </a>
                        <a href="mailto:invest@capitalinvestments.com" className="bg-white text-gray-900 px-10 py-4 font-bold hover:bg-gray-100 transition">
                            ✉️ EMAIL US
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
