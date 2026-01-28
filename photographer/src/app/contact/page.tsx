export default function Contact() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-5xl font-light mb-6 tracking-widest text-gray-900">CONTACT</h1>
                    <div className="w-16 h-px bg-gray-900 mx-auto mb-4"></div>
                    <p className="text-xl text-gray-600 font-light">Let's create something beautiful together</p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Form */}
                        <div>
                            <h2 className="text-3xl font-light mb-8 tracking-wide text-gray-900">Send a Message</h2>
                            <form className="space-y-6">
                                <div>
                                    <label className="block text-gray-700 font-light mb-2">Name</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none font-light"
                                        placeholder="Your name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-light mb-2">Email</label>
                                    <input
                                        type="email"
                                        className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none font-light"
                                        placeholder="your@email.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-light mb-2">Phone</label>
                                    <input
                                        type="tel"
                                        className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none font-light"
                                        placeholder="(555) 123-4567"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-light mb-2">Service Interest</label>
                                    <select className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none font-light">
                                        <option>Wedding Photography</option>
                                        <option>Portrait Session</option>
                                        <option>Event Coverage</option>
                                        <option>Corporate Photography</option>
                                        <option>Lifestyle Session</option>
                                        <option>Commercial Photography</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-light mb-2">Event Date (if applicable)</label>
                                    <input
                                        type="date"
                                        className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none font-light"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-light mb-2">Message</label>
                                    <textarea
                                        rows={5}
                                        className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none font-light"
                                        placeholder="Tell me about your project..."
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-gray-900 text-white px-8 py-4 font-light hover:bg-gray-800 transition tracking-wide"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <h2 className="text-3xl font-light mb-8 tracking-wide text-gray-900">Get in Touch</h2>
                            <div className="space-y-8 mb-12">
                                <div>
                                    <h3 className="text-xl font-light mb-2 tracking-wide text-gray-900">Email</h3>
                                    <p className="text-gray-600 font-light">hello@lensandlight.com</p>
                                </div>
                                <div>
                                    <h3 className="text-xl font-light mb-2 tracking-wide text-gray-900">Phone</h3>
                                    <p className="text-gray-600 font-light">(555) 123-4567</p>
                                </div>
                                <div>
                                    <h3 className="text-xl font-light mb-2 tracking-wide text-gray-900">Studio Location</h3>
                                    <p className="text-gray-600 font-light">
                                        123 Photography Lane<br />
                                        Creative District<br />
                                        New York, NY 10001
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-xl font-light mb-2 tracking-wide text-gray-900">Hours</h3>
                                    <p className="text-gray-600 font-light">
                                        Monday - Friday: 9:00 AM - 6:00 PM<br />
                                        Saturday: By Appointment<br />
                                        Sunday: Closed
                                    </p>
                                </div>
                            </div>

                            <div className="border-t border-gray-200 pt-8">
                                <h3 className="text-xl font-light mb-4 tracking-wide text-gray-900">Follow Me</h3>
                                <div className="flex gap-6">
                                    <a href="#" className="text-gray-600 hover:text-gray-900 transition font-light">Instagram</a>
                                    <a href="#" className="text-gray-600 hover:text-gray-900 transition font-light">Facebook</a>
                                    <a href="#" className="text-gray-600 hover:text-gray-900 transition font-light">LinkedIn</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-light text-center mb-4 tracking-widest text-gray-900">FREQUENTLY ASKED QUESTIONS</h2>
                    <div className="w-16 h-px bg-gray-900 mx-auto mb-16"></div>
                    <div className="space-y-8">
                        {[
                            { q: "How far in advance should I book?", a: "For weddings, I recommend booking 6-12 months in advance. For other sessions, 2-4 weeks notice is typically sufficient." },
                            { q: "What is your turnaround time?", a: "Wedding galleries are delivered within 4-6 weeks. Portrait and event sessions are typically ready within 2-3 weeks." },
                            { q: "Do you travel for shoots?", a: "Yes, I'm available for travel both domestically and internationally. Travel fees may apply." },
                            { q: "What is included in your packages?", a: "All packages include professional editing, an online gallery, and print rights. Specific inclusions vary by service." }
                        ].map((faq, i) => (
                            <div key={i} className="border-b border-gray-200 pb-6">
                                <h3 className="text-xl font-light mb-3 tracking-wide text-gray-900">{faq.q}</h3>
                                <p className="text-gray-600 font-light leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
