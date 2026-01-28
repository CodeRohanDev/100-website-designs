export default function Contact() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
            {/* Hero */}
            <section className="py-20 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-7xl font-black text-white mb-6">CONTACT ME</h1>
                    <p className="text-2xl text-white font-bold">🎨 Let's Create Something Amazing 🌈</p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Form */}
                        <div className="bg-white p-8 rounded-3xl shadow-2xl">
                            <h2 className="text-4xl font-black mb-8 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                                Send Me A Message
                            </h2>
                            <form className="space-y-6">
                                <div>
                                    <label className="block text-gray-700 font-bold mb-2">Name</label>
                                    <input type="text" className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:outline-none font-semibold" placeholder="Your name" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-bold mb-2">Email</label>
                                    <input type="email" className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:outline-none font-semibold" placeholder="your@email.com" />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-bold mb-2">Project Type</label>
                                    <select className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:outline-none font-semibold">
                                        <option>Custom Artwork</option>
                                        <option>Mural</option>
                                        <option>Digital Art</option>
                                        <option>Commission</option>
                                        <option>Workshop</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-bold mb-2">Budget</label>
                                    <select className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:outline-none font-semibold">
                                        <option>Under $500</option>
                                        <option>$500 - $1,000</option>
                                        <option>$1,000 - $3,000</option>
                                        <option>$3,000 - $5,000</option>
                                        <option>$5,000+</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-bold mb-2">Message</label>
                                    <textarea rows={5} className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:outline-none font-semibold" placeholder="Tell me about your project..."></textarea>
                                </div>
                                <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full text-xl font-black hover:scale-105 transition transform">
                                    SEND MESSAGE
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <div className="bg-gradient-to-br from-purple-600 to-pink-600 p-8 rounded-3xl shadow-2xl text-white mb-8">
                                <h2 className="text-4xl font-black mb-8">Get In Touch</h2>
                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <span className="text-3xl">📧</span>
                                        <div>
                                            <h3 className="text-xl font-black mb-1">Email</h3>
                                            <p className="text-lg">hello@colorwave.art</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <span className="text-3xl">📱</span>
                                        <div>
                                            <h3 className="text-xl font-black mb-1">Phone</h3>
                                            <p className="text-lg">(555) 789-0123</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <span className="text-3xl">📍</span>
                                        <div>
                                            <h3 className="text-xl font-black mb-1">Studio</h3>
                                            <p className="text-lg">123 Color Street<br />Art District, CA 90210</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <span className="text-3xl">⏰</span>
                                        <div>
                                            <h3 className="text-xl font-black mb-1">Hours</h3>
                                            <p className="text-lg">Mon-Fri: 9AM - 6PM<br />Weekends: By Appointment</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white p-8 rounded-3xl shadow-2xl">
                                <h3 className="text-3xl font-black mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                                    Follow My Work
                                </h3>
                                <div className="flex gap-4">
                                    <a href="#" className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white text-2xl hover:scale-110 transition transform">
                                        📷
                                    </a>
                                    <a href="#" className="w-16 h-16 bg-gradient-to-r from-pink-600 to-orange-600 rounded-full flex items-center justify-center text-white text-2xl hover:scale-110 transition transform">
                                        🎨
                                    </a>
                                    <a href="#" className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl hover:scale-110 transition transform">
                                        💼
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-5xl font-black text-center mb-16 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        FAQ
                    </h2>
                    <div className="space-y-6">
                        {[
                            { q: "How long does a custom piece take?", a: "Typically 2-4 weeks depending on size and complexity." },
                            { q: "Do you ship internationally?", a: "Yes! I ship worldwide with secure packaging." },
                            { q: "Can I visit your studio?", a: "Absolutely! Just book an appointment first." },
                            { q: "Do you offer payment plans?", a: "Yes, for projects over $1,000." }
                        ].map((faq, i) => (
                            <div key={i} className="bg-gradient-to-r from-pink-100 to-purple-100 p-6 rounded-2xl">
                                <h3 className="text-xl font-black text-gray-800 mb-2">{faq.q}</h3>
                                <p className="text-gray-600 font-semibold">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
