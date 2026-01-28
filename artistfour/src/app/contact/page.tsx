export default function Contact() {
    return (
        <div className="min-h-screen bg-amber-50">
            {/* Hero */}
            <section className="py-20 bg-amber-900 text-amber-50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-serif font-bold mb-6">Contact</h1>
                    <div className="w-24 h-1 bg-amber-500 mx-auto mb-4"></div>
                    <p className="text-2xl font-serif italic">Let's Create Something Timeless</p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Form */}
                        <div className="border-8 border-double border-amber-800 p-8 bg-white">
                            <h2 className="text-4xl font-serif font-bold mb-8 text-amber-900">Send a Message</h2>
                            <form className="space-y-6">
                                <div>
                                    <label className="block text-amber-900 font-serif font-bold mb-2">Name</label>
                                    <input type="text" className="w-full px-4 py-3 border-2 border-amber-800 focus:border-amber-900 focus:outline-none font-serif bg-amber-50" placeholder="Your name" />
                                </div>
                                <div>
                                    <label className="block text-amber-900 font-serif font-bold mb-2">Email</label>
                                    <input type="email" className="w-full px-4 py-3 border-2 border-amber-800 focus:border-amber-900 focus:outline-none font-serif bg-amber-50" placeholder="your@email.com" />
                                </div>
                                <div>
                                    <label className="block text-amber-900 font-serif font-bold mb-2">Service Interest</label>
                                    <select className="w-full px-4 py-3 border-2 border-amber-800 focus:border-amber-900 focus:outline-none font-serif bg-amber-50">
                                        <option>Custom Portrait</option>
                                        <option>Restoration</option>
                                        <option>Commission</option>
                                        <option>Still Life</option>
                                        <option>Landscape</option>
                                        <option>Consultation</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-amber-900 font-serif font-bold mb-2">Budget Range</label>
                                    <select className="w-full px-4 py-3 border-2 border-amber-800 focus:border-amber-900 focus:outline-none font-serif bg-amber-50">
                                        <option>Under $1,000</option>
                                        <option>$1,000 - $2,500</option>
                                        <option>$2,500 - $5,000</option>
                                        <option>$5,000 - $10,000</option>
                                        <option>$10,000+</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-amber-900 font-serif font-bold mb-2">Message</label>
                                    <textarea rows={5} className="w-full px-4 py-3 border-2 border-amber-800 focus:border-amber-900 focus:outline-none font-serif bg-amber-50" placeholder="Tell me about your project..."></textarea>
                                </div>
                                <button type="submit" className="w-full bg-amber-800 text-amber-50 px-8 py-4 text-lg font-serif hover:bg-amber-900 transition border-2 border-amber-900">
                                    Send Message
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <div className="border-4 border-amber-800 p-8 bg-white mb-8">
                                <h2 className="text-4xl font-serif font-bold mb-8 text-amber-900">Studio Information</h2>
                                <div className="space-y-6 font-serif text-amber-800">
                                    <div className="flex items-start gap-4">
                                        <span className="text-3xl">📧</span>
                                        <div>
                                            <h3 className="text-xl font-bold mb-1">Email</h3>
                                            <p>hello@vintagearts.com</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <span className="text-3xl">📱</span>
                                        <div>
                                            <h3 className="text-xl font-bold mb-1">Phone</h3>
                                            <p>(555) 456-7890</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <span className="text-3xl">📍</span>
                                        <div>
                                            <h3 className="text-xl font-bold mb-1">Studio Address</h3>
                                            <p>456 Heritage Lane<br />Classic District, NY 10001</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <span className="text-3xl">⏰</span>
                                        <div>
                                            <h3 className="text-xl font-bold mb-1">Studio Hours</h3>
                                            <p>Tuesday-Saturday: 10AM - 5PM<br />By Appointment Only</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="border-4 border-amber-800 p-8 bg-amber-100">
                                <h3 className="text-2xl font-serif font-bold mb-4 text-amber-900">Visit the Studio</h3>
                                <p className="font-serif text-amber-800 mb-4">
                                    Schedule a visit to see works in progress and discuss your commission in person.
                                </p>
                                <p className="font-serif text-amber-700 italic">
                                    Please call ahead to arrange an appointment.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-20 bg-white">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-5xl font-serif font-bold text-center mb-4 text-amber-900">Frequently Asked Questions</h2>
                    <div className="w-24 h-1 bg-amber-800 mx-auto mb-16"></div>
                    <div className="space-y-6">
                        {[
                            { q: "How long does a commission take?", a: "Typically 4-8 weeks depending on size and complexity." },
                            { q: "Do you work from photographs?", a: "Yes, I can work from high-quality photographs for portraits." },
                            { q: "What is your cancellation policy?", a: "50% deposit is non-refundable once work begins." },
                            { q: "Do you offer framing services?", a: "Yes, all packages include professional framing options." }
                        ].map((faq, i) => (
                            <div key={i} className="border-4 border-amber-800 p-6 bg-amber-50">
                                <h3 className="text-xl font-serif font-bold text-amber-900 mb-2">{faq.q}</h3>
                                <p className="font-serif text-amber-700">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
