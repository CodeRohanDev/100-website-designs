export default function Contact() {
    return (
        <div className="min-h-screen bg-slate-950">
            {/* Hero */}
            <section className="py-24 bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-bold mb-6 text-white">CONTACT</h1>
                    <div className="w-24 h-1 bg-amber-500 mx-auto mb-4"></div>
                    <p className="text-xl text-slate-400">Let's create excellence together</p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Form */}
                        <div className="bg-slate-900 p-8 border border-amber-500/20">
                            <h2 className="text-3xl font-bold mb-8 text-white">SEND INQUIRY</h2>
                            <form className="space-y-6">
                                <div>
                                    <label className="block text-slate-400 mb-2 font-semibold">Full Name</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 bg-slate-950 border border-slate-700 focus:border-amber-500 focus:outline-none text-white"
                                        placeholder="Your name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-slate-400 mb-2 font-semibold">Email Address</label>
                                    <input
                                        type="email"
                                        className="w-full px-4 py-3 bg-slate-950 border border-slate-700 focus:border-amber-500 focus:outline-none text-white"
                                        placeholder="your@email.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-slate-400 mb-2 font-semibold">Phone Number</label>
                                    <input
                                        type="tel"
                                        className="w-full px-4 py-3 bg-slate-950 border border-slate-700 focus:border-amber-500 focus:outline-none text-white"
                                        placeholder="(555) 123-4567"
                                    />
                                </div>
                                <div>
                                    <label className="block text-slate-400 mb-2 font-semibold">Service Interest</label>
                                    <select className="w-full px-4 py-3 bg-slate-950 border border-slate-700 focus:border-amber-500 focus:outline-none text-white">
                                        <option>Luxury Wedding</option>
                                        <option>Executive Portrait</option>
                                        <option>Premium Event</option>
                                        <option>Editorial & Fashion</option>
                                        <option>Architectural</option>
                                        <option>Brand Photography</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-slate-400 mb-2 font-semibold">Event Date</label>
                                    <input
                                        type="date"
                                        className="w-full px-4 py-3 bg-slate-950 border border-slate-700 focus:border-amber-500 focus:outline-none text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-slate-400 mb-2 font-semibold">Project Details</label>
                                    <textarea
                                        rows={5}
                                        className="w-full px-4 py-3 bg-slate-950 border border-slate-700 focus:border-amber-500 focus:outline-none text-white"
                                        placeholder="Tell us about your project..."
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-amber-500 text-slate-950 px-8 py-4 font-bold hover:bg-amber-600 transition"
                                >
                                    SUBMIT INQUIRY
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <div className="bg-slate-900 p-8 border border-amber-500/20 mb-8">
                                <h2 className="text-3xl font-bold mb-8 text-white">GET IN TOUCH</h2>
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-xl font-bold mb-2 text-amber-500">Email</h3>
                                        <p className="text-slate-400">contact@elitelens.com</p>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2 text-amber-500">Phone</h3>
                                        <p className="text-slate-400">(555) 345-6789</p>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2 text-amber-500">Studio</h3>
                                        <p className="text-slate-400">
                                            Premium Photography District<br />
                                            New York, NY 10001
                                        </p>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2 text-amber-500">Hours</h3>
                                        <p className="text-slate-400">
                                            Monday - Friday: 9:00 AM - 6:00 PM<br />
                                            Saturday: By Appointment<br />
                                            Sunday: Closed
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-slate-900 p-8 border border-amber-500/20">
                                <h3 className="text-2xl font-bold mb-4 text-white">FOLLOW US</h3>
                                <div className="flex gap-4">
                                    <a href="#" className="text-slate-400 hover:text-amber-500 transition font-semibold">Instagram</a>
                                    <a href="#" className="text-slate-400 hover:text-amber-500 transition font-semibold">LinkedIn</a>
                                    <a href="#" className="text-slate-400 hover:text-amber-500 transition font-semibold">Vimeo</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-24 bg-slate-900">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-5xl font-bold text-center mb-4 text-white">FREQUENTLY ASKED</h2>
                    <div className="w-24 h-1 bg-amber-500 mx-auto mb-16"></div>
                    <div className="space-y-6">
                        {[
                            { q: "What is your booking process?", a: "We require a signed contract and 50% deposit to secure your date. The remaining balance is due 2 weeks before the event." },
                            { q: "Do you travel for assignments?", a: "Yes, we work with clients worldwide. Travel fees are calculated based on location and duration." },
                            { q: "What is your turnaround time?", a: "Wedding galleries are delivered within 8-10 weeks. Corporate and event projects typically within 3-4 weeks." },
                            { q: "Do you offer payment plans?", a: "Yes, we offer flexible payment plans for projects over $5,000." }
                        ].map((faq, i) => (
                            <div key={i} className="bg-slate-950 p-6 border border-amber-500/20">
                                <h3 className="text-xl font-bold mb-3 text-white">{faq.q}</h3>
                                <p className="text-slate-400 leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
