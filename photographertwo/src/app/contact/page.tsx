export default function Contact() {
    return (
        <div className="min-h-screen bg-stone-50">
            {/* Hero */}
            <section className="py-24 bg-amber-50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-5xl font-serif mb-6 text-stone-800">Get in Touch</h1>
                    <p className="text-xl text-stone-600">Let's create something beautiful together</p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Form */}
                        <div className="bg-white p-8 rounded-lg shadow-sm">
                            <h2 className="text-3xl font-serif mb-8 text-stone-800">Send a Message</h2>
                            <form className="space-y-6">
                                <div>
                                    <label className="block text-stone-700 mb-2">Name</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 border border-stone-300 rounded focus:border-amber-700 focus:outline-none"
                                        placeholder="Your name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-stone-700 mb-2">Email</label>
                                    <input
                                        type="email"
                                        className="w-full px-4 py-3 border border-stone-300 rounded focus:border-amber-700 focus:outline-none"
                                        placeholder="your@email.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-stone-700 mb-2">Phone</label>
                                    <input
                                        type="tel"
                                        className="w-full px-4 py-3 border border-stone-300 rounded focus:border-amber-700 focus:outline-none"
                                        placeholder="(555) 123-4567"
                                    />
                                </div>
                                <div>
                                    <label className="block text-stone-700 mb-2">Session Type</label>
                                    <select className="w-full px-4 py-3 border border-stone-300 rounded focus:border-amber-700 focus:outline-none">
                                        <option>Wedding</option>
                                        <option>Family Session</option>
                                        <option>Lifestyle Session</option>
                                        <option>Couples Session</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-stone-700 mb-2">Preferred Date</label>
                                    <input
                                        type="date"
                                        className="w-full px-4 py-3 border border-stone-300 rounded focus:border-amber-700 focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-stone-700 mb-2">Tell Me About Your Vision</label>
                                    <textarea
                                        rows={5}
                                        className="w-full px-4 py-3 border border-stone-300 rounded focus:border-amber-700 focus:outline-none"
                                        placeholder="Share your ideas, location preferences, or any questions..."
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-amber-700 text-white px-8 py-4 hover:bg-amber-800 transition"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <div className="bg-white p-8 rounded-lg shadow-sm mb-8">
                                <h2 className="text-3xl font-serif mb-8 text-stone-800">Contact Information</h2>
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-xl font-serif mb-2 text-stone-800">Email</h3>
                                        <p className="text-stone-600">hello@naturalframes.com</p>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-serif mb-2 text-stone-800">Phone</h3>
                                        <p className="text-stone-600">(555) 234-5678</p>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-serif mb-2 text-stone-800">Location</h3>
                                        <p className="text-stone-600">
                                            Pacific Northwest<br />
                                            Available for travel
                                        </p>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-serif mb-2 text-stone-800">Response Time</h3>
                                        <p className="text-stone-600">
                                            I typically respond within 24-48 hours
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-amber-50 p-8 rounded-lg">
                                <h3 className="text-2xl font-serif mb-4 text-stone-800">Follow Along</h3>
                                <p className="text-stone-600 mb-6">
                                    See more of my work and behind-the-scenes moments on social media
                                </p>
                                <div className="flex gap-4">
                                    <a href="#" className="text-stone-700 hover:text-amber-700 transition">Instagram</a>
                                    <a href="#" className="text-stone-700 hover:text-amber-700 transition">Pinterest</a>
                                    <a href="#" className="text-stone-700 hover:text-amber-700 transition">Facebook</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-24 bg-amber-50">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-serif text-center mb-16 text-stone-800">Common Questions</h2>
                    <div className="space-y-8">
                        {[
                            { q: "How far in advance should I book?", a: "For weddings, I recommend 8-12 months. For other sessions, 3-4 weeks is usually perfect." },
                            { q: "What should we wear?", a: "I'll send you a style guide with suggestions! Generally, comfortable clothes in neutral or earthy tones work beautifully." },
                            { q: "What if it rains?", a: "We'll reschedule for another day. I always keep backup dates available." },
                            { q: "When will we receive our photos?", a: "Wedding galleries are ready in 6-8 weeks. Other sessions are typically delivered within 3-4 weeks." }
                        ].map((faq, i) => (
                            <div key={i} className="bg-white p-6 rounded-lg">
                                <h3 className="text-xl font-serif mb-3 text-stone-800">{faq.q}</h3>
                                <p className="text-stone-600 leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
