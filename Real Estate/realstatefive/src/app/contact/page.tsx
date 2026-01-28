import Image from "next/image";

export default function Contact() {
    return (
        <div className="min-h-screen bg-white pt-20">
            {/* Hero */}
            <section className="relative h-96 flex items-center">
                <Image src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80" alt="Contact" fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-teal-900/80 to-teal-600/60"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-7xl font-bold text-white mb-4">Get In <span className="text-coral-400">Touch</span></h1>
                    <p className="text-xl text-white">Let's plan your perfect beach vacation</p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-20 bg-gradient-to-b from-teal-50 to-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div className="bg-white p-10 rounded-3xl shadow-xl">
                            <h2 className="text-4xl font-bold mb-6 text-teal-800">Book Your Stay</h2>
                            <form className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold mb-2 text-gray-700">First Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-teal-500" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold mb-2 text-gray-700">Last Name</label>
                                        <input type="text" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-teal-500" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Email</label>
                                    <input type="email" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-teal-500" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Phone</label>
                                    <input type="tel" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-teal-500" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Destination</label>
                                    <select className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-teal-500">
                                        <option>California Coast</option>
                                        <option>Florida Keys</option>
                                        <option>Hawaiian Islands</option>
                                        <option>Caribbean</option>
                                        <option>Outer Banks</option>
                                        <option>Not Sure Yet</option>
                                    </select>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold mb-2 text-gray-700">Check-In</label>
                                        <input type="date" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-teal-500" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold mb-2 text-gray-700">Check-Out</label>
                                        <input type="date" className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-teal-500" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Number of Guests</label>
                                    <select className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-teal-500">
                                        <option>2 Guests</option>
                                        <option>4 Guests</option>
                                        <option>6 Guests</option>
                                        <option>8 Guests</option>
                                        <option>10+ Guests</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Special Requests</label>
                                    <textarea rows={4} className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-teal-500"></textarea>
                                </div>
                                <button type="submit" className="w-full bg-coral-500 text-white px-8 py-4 rounded-full hover:bg-coral-600 transition font-bold text-lg shadow-lg">
                                    SUBMIT INQUIRY
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <div className="bg-teal-600 p-10 rounded-3xl shadow-xl mb-8 text-white">
                                <h3 className="text-3xl font-bold mb-6">Contact Information</h3>
                                <div className="space-y-6">
                                    <div className="flex items-start">
                                        <span className="text-3xl mr-4">📍</span>
                                        <div>
                                            <div className="font-bold mb-1">Main Office</div>
                                            <div className="text-teal-100">123 Ocean Drive</div>
                                            <div className="text-teal-100">Malibu, CA 90265</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <span className="text-3xl mr-4">📞</span>
                                        <div>
                                            <div className="font-bold mb-1">Phone</div>
                                            <div className="text-teal-100">+1 (555) BEACH-01</div>
                                            <div className="text-teal-100">+1 (555) 232-2401</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <span className="text-3xl mr-4">✉️</span>
                                        <div>
                                            <div className="font-bold mb-1">Email</div>
                                            <div className="text-teal-100">stay@coastalretreats.com</div>
                                            <div className="text-teal-100">info@coastalretreats.com</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <span className="text-3xl mr-4">🕐</span>
                                        <div>
                                            <div className="font-bold mb-1">Hours</div>
                                            <div className="text-teal-100">Monday - Friday: 8:00 AM - 8:00 PM</div>
                                            <div className="text-teal-100">Saturday - Sunday: 9:00 AM - 6:00 PM</div>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <span className="text-3xl mr-4">🌊</span>
                                        <div>
                                            <div className="font-bold mb-1">24/7 Support</div>
                                            <div className="text-teal-100">Emergency assistance available</div>
                                            <div className="text-teal-100">for all current guests</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white p-10 rounded-3xl shadow-xl">
                                <h3 className="text-3xl font-bold mb-6 text-teal-800">Why Book With Us</h3>
                                <ul className="space-y-4">
                                    {[
                                        "80+ handpicked beachfront properties",
                                        "4.9-star average guest rating",
                                        "Best price guarantee",
                                        "Instant booking confirmation",
                                        "24/7 concierge service",
                                        "Flexible cancellation policies",
                                        "Professional cleaning standards",
                                        "Local area expertise"
                                    ].map((item, i) => (
                                        <li key={i} className="flex items-start">
                                            <span className="text-coral-500 mr-3 text-xl">✓</span>
                                            <span className="text-gray-700">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Locations */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-6xl font-bold mb-4 text-teal-800">Our Beach Locations</h2>
                        <p className="text-xl text-gray-600">Properties across the most beautiful coastlines</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {[
                            { name: "Malibu, CA", properties: "12 Properties" },
                            { name: "Miami Beach, FL", properties: "10 Properties" },
                            { name: "Maui, HI", properties: "8 Properties" },
                            { name: "Key West, FL", properties: "9 Properties" },
                            { name: "San Diego, CA", properties: "11 Properties" },
                            { name: "Outer Banks, NC", properties: "7 Properties" },
                            { name: "Laguna Beach, CA", properties: "8 Properties" },
                            { name: "Kauai, HI", properties: "6 Properties" },
                            { name: "Caribbean Islands", properties: "9 Properties" }
                        ].map((location, i) => (
                            <div key={i} className="bg-gradient-to-b from-teal-50 to-white p-6 rounded-3xl hover:shadow-lg transition">
                                <div className="text-3xl mb-2">🏖️</div>
                                <div className="text-xl font-bold text-teal-800 mb-1">{location.name}</div>
                                <div className="text-coral-500 font-semibold">{location.properties}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-20 bg-gradient-to-b from-teal-50 to-white">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-6xl font-bold mb-4 text-teal-800">Frequently Asked Questions</h2>
                        <p className="text-xl text-gray-600">Everything you need to know</p>
                    </div>
                    <div className="space-y-6">
                        {[
                            { q: "What's included in the rental?", a: "All properties include linens, towels, fully equipped kitchens, WiFi, and beach gear. Specific amenities vary by property." },
                            { q: "What's your cancellation policy?", a: "We offer flexible cancellation up to 30 days before check-in for a full refund. See individual property pages for details." },
                            { q: "Do you allow pets?", a: "Many of our properties are pet-friendly! Look for the pet-friendly badge on property listings." },
                            { q: "Is there a minimum stay?", a: "Most properties require a 3-night minimum, with 7-night minimums during peak season." }
                        ].map((faq, i) => (
                            <div key={i} className="bg-white p-6 rounded-3xl shadow-lg">
                                <h3 className="text-xl font-bold text-teal-800 mb-2">{faq.q}</h3>
                                <p className="text-gray-600">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-gradient-to-r from-teal-600 to-teal-700">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-6xl font-bold text-white mb-6">Ready for Paradise?</h2>
                    <p className="text-xl text-teal-100 mb-8">Your dream beach vacation is just a click away</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="tel:+15552322401" className="bg-coral-500 text-white px-10 py-4 rounded-full font-bold hover:bg-coral-600 transition text-lg shadow-lg">
                            📞 CALL NOW
                        </a>
                        <a href="mailto:stay@coastalretreats.com" className="bg-white text-teal-600 px-10 py-4 rounded-full font-bold hover:bg-gray-100 transition text-lg shadow-lg">
                            ✉️ EMAIL US
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
