export default function Contact() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-coral-50">
            {/* Hero */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-bold mb-6 text-gray-900">Get in Touch</h1>
                    <p className="text-xl text-gray-600">Let's create something beautiful together</p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Form */}
                        <div className="bg-white p-8 rounded-3xl shadow-lg">
                            <h2 className="text-3xl font-bold mb-8 text-gray-900">Send a Message</h2>
                            <form className="space-y-6">
                                <div>
                                    <label className="block text-gray-700 mb-2 font-semibold">Name</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-600 focus:outline-none"
                                        placeholder="Your name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 mb-2 font-semibold">Email</label>
                                    <input
                                        type="email"
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-600 focus:outline-none"
                                        placeholder="your@email.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 mb-2 font-semibold">Phone</label>
                                    <input
                                        type="tel"
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-600 focus:outline-none"
                                        placeholder="(555) 123-4567"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 mb-2 font-semibold">Service Interest</label>
                                    <select className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-600 focus:outline-none">
                                        <option>Creative Wedding</option>
                                        <option>Artistic Portrait</option>
                                        <option>Brand Photography</option>
                                        <option>Event Photography</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-700 mb-2 font-semibold">Preferred Date</label>
                                    <input
                                        type="date"
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-600 focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 mb-2 font-semibold">Tell Me About Your Vision</label>
                                    <textarea
                                        rows={5}
                                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-teal-600 focus:outline-none"
                                        placeholder="Share your ideas and creative vision..."
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-8 py-4 rounded-full hover:shadow-lg transition font-semibold"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <div className="bg-white p-8 rounded-3xl shadow-lg mb-8">
                                <h2 className="text-3xl font-bold mb-8 text-gray-900">Contact Info</h2>
                                <div className="space-y-6">
                                    <div>
                                        <h3 className="text-xl font-bold mb-2 text-teal-600">Email</h3>
                                        <p className="text-gray-600">hello@artisanshots.com</p>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2 text-teal-600">Phone</h3>
                                        <p className="text-gray-600">(555) 456-7890</p>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2 text-teal-600">Studio</h3>
                                        <p className="text-gray-600">
                                            Creative District<br />
                                            Portland, OR 97201
                                        </p>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold mb-2 text-teal-600">Hours</h3>
                                        <p className="text-gray-600">
                                            Tuesday - Saturday: 10AM - 6PM<br />
                                            Sunday & Monday: By Appointment
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gradient-to-r from-teal-600 to-cyan-600 p-8 rounded-3xl text-white">
                                <h3 className="text-2xl font-bold mb-4">Follow My Work</h3>
                                <p className="mb-6 text-teal-100">
                                    See more creative projects and behind-the-scenes content
                                </p>
                                <div className="flex gap-4">
                                    <a href="#" className="hover:text-teal-200 transition font-semibold">Instagram</a>
                                    <a href="#" className="hover:text-teal-200 transition font-semibold">Behance</a>
                                    <a href="#" className="hover:text-teal-200 transition font-semibold">Pinterest</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-24 bg-white">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-5xl font-bold text-center mb-16 text-gray-900">Common Questions</h2>
                    <div className="space-y-6">
                        {[
                            { q: "How would you describe your style?", a: "My style is creative and artistic, blending fine art principles with modern photography techniques to create unique, expressive images." },
                            { q: "How far in advance should I book?", a: "For weddings, 6-9 months is ideal. For other sessions, 2-3 weeks notice works great." },
                            { q: "Do you travel for shoots?", a: "Yes! I love traveling for creative projects. Travel fees apply for locations over 50 miles." },
                            { q: "When will I receive my photos?", a: "Wedding galleries are ready in 6-8 weeks. Other sessions typically within 2-3 weeks." }
                        ].map((faq, i) => (
                            <div key={i} className="bg-gradient-to-r from-teal-50 to-cyan-50 p-6 rounded-2xl">
                                <h3 className="text-xl font-bold mb-3 text-gray-900">{faq.q}</h3>
                                <p className="text-gray-600 leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
