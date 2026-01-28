import Image from "next/image";

export default function Contact() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="relative h-96 flex items-center">
                <Image
                    src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=80"
                    alt="Contact Us"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-slate-900/60"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-bold text-white mb-4">Contact Us</h1>
                    <p className="text-2xl text-gray-200">Let's start planning your adventure</p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Contact Form */}
                        <div>
                            <h2 className="text-4xl font-bold mb-8 text-slate-900">Send Us a Message</h2>
                            <form className="space-y-6">
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Email</label>
                                    <input
                                        type="email"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500"
                                        placeholder="john@example.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                                    <input
                                        type="tel"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500"
                                        placeholder="+1 (555) 123-4567"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Interested In</label>
                                    <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500">
                                        <option>Select a destination</option>
                                        <option>Swiss Alps</option>
                                        <option>Maldives</option>
                                        <option>Iceland</option>
                                        <option>African Safari</option>
                                        <option>Amazon Rainforest</option>
                                        <option>Arctic Circle</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Message</label>
                                    <textarea
                                        rows={6}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500"
                                        placeholder="Tell us about your dream adventure..."
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-amber-500 text-slate-900 px-8 py-4 font-bold hover:bg-amber-600 transition"
                                >
                                    SEND MESSAGE
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <h2 className="text-4xl font-bold mb-8 text-slate-900">Get In Touch</h2>
                            <div className="space-y-8">
                                <div className="flex items-start space-x-4">
                                    <div className="text-4xl">📍</div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-2">Visit Us</h3>
                                        <p className="text-gray-700">123 Travel Street<br />New York, NY 10001<br />United States</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="text-4xl">📞</div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-2">Call Us</h3>
                                        <p className="text-gray-700">+1 (555) 123-4567<br />Mon-Fri: 9AM - 6PM EST</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="text-4xl">✉️</div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-2">Email Us</h3>
                                        <p className="text-gray-700">info@wanderlust.com<br />support@wanderlust.com</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="text-4xl">🌐</div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-2">Follow Us</h3>
                                        <div className="flex space-x-4">
                                            <a href="#" className="text-amber-500 hover:text-amber-600 font-semibold">Facebook</a>
                                            <a href="#" className="text-amber-500 hover:text-amber-600 font-semibold">Instagram</a>
                                            <a href="#" className="text-amber-500 hover:text-amber-600 font-semibold">Twitter</a>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Map Placeholder */}
                            <div className="mt-12 relative h-80 bg-gray-200 rounded-lg overflow-hidden">
                                <Image
                                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80"
                                    alt="Map"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-bold mb-4 text-slate-900">Frequently Asked Questions</h2>
                        <p className="text-xl text-gray-600">Quick answers to common questions</p>
                    </div>
                    <div className="space-y-6">
                        {[
                            { q: "How far in advance should I book?", a: "We recommend booking 3-6 months in advance for popular destinations, especially during peak seasons." },
                            { q: "What's included in the tour price?", a: "All tours include accommodation, meals, transportation, expert guides, and activities as specified in the itinerary." },
                            { q: "Do you offer travel insurance?", a: "Yes, we offer comprehensive travel insurance options for all our tours. We highly recommend purchasing coverage." },
                            { q: "Can tours be customized?", a: "Absolutely! We specialize in creating custom itineraries tailored to your preferences and interests." }
                        ].map((faq, i) => (
                            <div key={i} className="bg-white p-6 rounded-lg shadow">
                                <h3 className="text-xl font-bold text-slate-900 mb-2">{faq.q}</h3>
                                <p className="text-gray-700">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
