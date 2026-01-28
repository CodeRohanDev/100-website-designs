import Image from "next/image";

export default function Contact() {
    return (
        <div className="min-h-screen bg-white pt-20">
            {/* Hero */}
            <section className="relative h-96 flex items-center">
                <Image src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1920&q=80" alt="Contact" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-violet-950/90 to-violet-950/50"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-7xl font-bold text-white mb-4">Get In <span className="text-cyan-400">Touch</span></h1>
                    <p className="text-xl text-gray-200">Let's find your perfect urban home</p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div className="bg-white p-10 rounded-2xl shadow-xl">
                            <h2 className="text-4xl font-bold mb-6 text-violet-950">Schedule a Tour</h2>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold mb-2 text-gray-700">First Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-cyan-400" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold mb-2 text-gray-700">Last Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-cyan-400" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Email</label>
                                    <input type="email" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-cyan-400" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Phone</label>
                                    <input type="tel" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-cyan-400" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Interested In</label>
                                    <select className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-cyan-400">
                                        <option>Skyline Tower</option>
                                        <option>The Metropolitan</option>
                                        <option>Urban Oasis</option>
                                        <option>Waterfront Residences</option>
                                        <option>Tech Hub Lofts</option>
                                        <option>Other / Not Sure</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Bedrooms</label>
                                    <select className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-cyan-400">
                                        <option>Studio</option>
                                        <option>1 Bedroom</option>
                                        <option>2 Bedrooms</option>
                                        <option>3 Bedrooms</option>
                                        <option>4+ Bedrooms</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Move-In Timeline</label>
                                    <select className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-cyan-400">
                                        <option>Immediately</option>
                                        <option>1-3 Months</option>
                                        <option>3-6 Months</option>
                                        <option>6+ Months</option>
                                        <option>Just Browsing</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Message</label>
                                    <textarea rows={4} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-cyan-400"></textarea>
                                </div>
                                <button type="submit" className="w-full bg-cyan-400 text-violet-950 px-8 py-4 rounded-lg hover:bg-cyan-300 transition font-bold text-lg">
                                    SCHEDULE TOUR
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <div className="bg-violet-950 p-10 rounded-2xl shadow-xl mb-8">
                                <h3 className="text-3xl font-bold mb-6 text-cyan-400">Contact Information</h3>
                                <div className="space-y-6 text-gray-300">
                                    <div className="flex items-start">
                                        <span className="text-3xl mr-4">📍</span>
                                        <div>
                                            <div className="font-bold text-white mb-1">Main Office</div>
                                            <div>456 Urban Plaza, Suite 2000</div>
                                            <div>Downtown District</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <span className="text-3xl mr-4">📞</span>
                                        <div>
                                            <div className="font-bold text-white mb-1">Phone</div>
                                            <div>+1 (555) URBAN-01</div>
                                            <div>+1 (555) 872-2601</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <span className="text-3xl mr-4">✉️</span>
                                        <div>
                                            <div className="font-bold text-white mb-1">Email</div>
                                            <div>hello@urbanliving.com</div>
                                            <div>tours@urbanliving.com</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <span className="text-3xl mr-4">🕐</span>
                                        <div>
                                            <div className="font-bold text-white mb-1">Office Hours</div>
                                            <div>Monday - Friday: 9:00 AM - 7:00 PM</div>
                                            <div>Saturday - Sunday: 10:00 AM - 6:00 PM</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <span className="text-3xl mr-4">🏢</span>
                                        <div>
                                            <div className="font-bold text-white mb-1">Leasing Office</div>
                                            <div>Walk-ins welcome at any property</div>
                                            <div>Virtual tours available 24/7</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white p-10 rounded-2xl shadow-xl">
                                <h3 className="text-3xl font-bold mb-6 text-violet-950">Why Choose Us</h3>
                                <ul className="space-y-4">
                                    {[
                                        "50+ buildings in prime locations",
                                        "5,000+ happy residents",
                                        "98% occupancy rate",
                                        "24/7 concierge service",
                                        "Premium amenities included",
                                        "Pet-friendly communities",
                                        "Flexible lease terms",
                                        "Virtual tours available"
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-start">
                                            <span className="text-cyan-500 mr-3 text-xl">✓</span>
                                            <span className="text-gray-700">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Neighborhoods */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-6xl font-bold mb-4 text-violet-950">Visit Our Properties</h2>
                        <p className="text-xl text-gray-600">Leasing offices in every neighborhood</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {[
                            { name: "Downtown Core", address: "456 Urban Plaza", phone: "(555) 872-2601" },
                            { name: "Financial District", address: "789 Wall Street", phone: "(555) 872-2602" },
                            { name: "Arts District", address: "321 Gallery Ave", phone: "(555) 872-2603" },
                            { name: "Waterfront", address: "654 Marina Blvd", phone: "(555) 872-2604" },
                            { name: "Tech Hub", address: "987 Innovation Dr", phone: "(555) 872-2605" },
                            { name: "Historic Quarter", address: "147 Heritage St", phone: "(555) 872-2606" }
                        ].map((location, i) => (
                            <div key={i} className="bg-gray-50 p-6 rounded-2xl hover:bg-violet-50 transition">
                                <div className="text-3xl mb-2">📍</div>
                                <div className="text-xl font-bold text-violet-950 mb-2">{location.name}</div>
                                <div className="text-gray-600 text-sm mb-1">{location.address}</div>
                                <div className="text-cyan-600 font-semibold text-sm">{location.phone}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-6xl font-bold mb-4 text-violet-950">Quick Questions</h2>
                        <p className="text-xl text-gray-600">Common inquiries from future residents</p>
                    </div>
                    <div className="space-y-6">
                        {[
                            { q: "Do you allow pets?", a: "Yes! Most of our properties are pet-friendly. We welcome dogs and cats with a small monthly pet fee." },
                            { q: "What's included in rent?", a: "Water, trash, and access to all building amenities. Some properties include utilities." },
                            { q: "How long are lease terms?", a: "We offer flexible terms from 6 to 24 months. Month-to-month available in select buildings." },
                            { q: "Is parking available?", a: "Yes, most buildings offer parking for an additional monthly fee. Some include valet service." }
                        ].map((faq, i) => (
                            <div key={i} className="bg-white p-6 rounded-2xl shadow-lg">
                                <h3 className="text-xl font-bold text-violet-950 mb-2">{faq.q}</h3>
                                <p className="text-gray-600">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-gradient-to-r from-violet-950 to-violet-800">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-6xl font-bold text-white mb-6">Ready to Move In?</h2>
                    <p className="text-xl text-gray-300 mb-8">Schedule a tour today and see why Urban Living is different</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="tel:+15558722601" className="bg-cyan-400 text-violet-950 px-10 py-4 font-bold hover:bg-cyan-300 transition text-lg">
                            📞 CALL NOW
                        </a>
                        <a href="mailto:hello@urbanliving.com" className="bg-white text-violet-950 px-10 py-4 font-bold hover:bg-gray-100 transition text-lg">
                            ✉️ EMAIL US
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
