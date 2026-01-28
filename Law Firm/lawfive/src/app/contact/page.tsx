import Link from "next/link";

export default function Contact() {
    return (
        <div className="min-h-screen bg-stone-50">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center bg-gradient-to-br from-purple-900 to-amber-900">
                <div className="max-w-7xl mx-auto px-4 text-white">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">
                        Contact Us
                    </h1>
                    <p className="text-2xl max-w-3xl leading-relaxed">
                        Schedule your consultation to discuss your estate planning needs
                    </p>
                </div>
            </section>

            {/* Contact Info & Form */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Information */}
                        <div>
                            <h2 className="text-4xl font-bold mb-8 text-stone-900">Get In Touch</h2>

                            <div className="space-y-8">
                                <div className="bg-stone-50 p-8 border-l-4 border-purple-700">
                                    <h3 className="text-2xl font-bold mb-4 text-purple-800">Office Location</h3>
                                    <p className="text-xl mb-2 font-semibold">Legacy & Trust Estate Planning</p>
                                    <p className="text-stone-700 text-lg">123 Commonwealth Avenue</p>
                                    <p className="text-stone-700 text-lg">Boston, MA 02116</p>
                                </div>

                                <div className="bg-stone-50 p-8 border-l-4 border-amber-600">
                                    <h3 className="text-2xl font-bold mb-4 text-amber-700">Phone & Email</h3>
                                    <a href="tel:5552345678" className="text-2xl font-bold hover:text-amber-700 transition block mb-2">
                                        (555) 234-5678
                                    </a>
                                    <a href="mailto:info@legacytrust.com" className="text-lg hover:text-amber-600 transition block">
                                        info@legacytrust.com
                                    </a>
                                    <p className="text-stone-600 mt-4">
                                        We respond to all inquiries within 24 hours
                                    </p>
                                </div>

                                <div className="bg-stone-50 p-8 border-l-4 border-purple-700">
                                    <h3 className="text-2xl font-bold mb-4 text-purple-800">Office Hours</h3>
                                    <div className="text-stone-700 space-y-2 text-lg">
                                        <p><span className="font-bold">Monday - Friday:</span> 9:00 AM - 5:00 PM</p>
                                        <p><span className="font-bold">Saturday:</span> By Appointment</p>
                                        <p><span className="font-bold">Sunday:</span> Closed</p>
                                        <p className="text-purple-700 font-bold mt-4">Evening appointments available upon request</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-stone-50 p-10 border-l-4 border-purple-700 shadow-xl">
                            <h2 className="text-4xl font-bold mb-8 text-stone-900">Schedule Consultation</h2>
                            <form className="space-y-6">
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-stone-700">Full Name *</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 bg-white border-2 border-stone-300 focus:border-purple-700 outline-none text-stone-900"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-stone-700">Phone Number *</label>
                                    <input
                                        type="tel"
                                        className="w-full px-4 py-3 bg-white border-2 border-stone-300 focus:border-purple-700 outline-none text-stone-900"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-stone-700">Email *</label>
                                    <input
                                        type="email"
                                        className="w-full px-4 py-3 bg-white border-2 border-stone-300 focus:border-purple-700 outline-none text-stone-900"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-stone-700">Type of Service *</label>
                                    <select className="w-full px-4 py-3 bg-white border-2 border-stone-300 focus:border-purple-700 outline-none text-stone-900">
                                        <option>Select Service</option>
                                        <option>Wills & Trusts</option>
                                        <option>Elder Law</option>
                                        <option>Probate Administration</option>
                                        <option>Asset Protection</option>
                                        <option>Healthcare Directives</option>
                                        <option>Business Succession</option>
                                        <option>Estate Tax Planning</option>
                                        <option>Powers of Attorney</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-stone-700">Tell Us About Your Needs *</label>
                                    <textarea
                                        rows={6}
                                        className="w-full px-4 py-3 bg-white border-2 border-stone-300 focus:border-purple-700 outline-none text-stone-900"
                                        placeholder="Please describe your estate planning needs..."
                                        required
                                    ></textarea>
                                </div>
                                <div className="bg-white p-4 border-l-4 border-purple-700">
                                    <p className="text-sm text-stone-700">
                                        <span className="text-purple-700 font-bold">Confidential:</span> All consultations are protected by attorney-client privilege.
                                    </p>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-purple-700 to-amber-600 text-white px-8 py-4 font-bold hover:shadow-lg transition text-lg"
                                >
                                    Request Consultation
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Contact Us */}
            <section className="py-20 bg-stone-100">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4 text-stone-900">What to Expect</h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-purple-700 to-amber-600 mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Comprehensive Review",
                                desc: "We'll review your assets, family situation, and goals to understand your unique needs.",
                                icon: "📋"
                            },
                            {
                                title: "Customized Strategy",
                                desc: "We'll explain your options and recommend strategies tailored to your circumstances.",
                                icon: "🎯"
                            },
                            {
                                title: "Clear Next Steps",
                                desc: "You'll leave with a clear understanding of the process, timeline, and investment required.",
                                icon: "✅"
                            }
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-8 border-l-4 border-purple-700 text-center shadow-md">
                                <div className="text-5xl mb-4">{item.icon}</div>
                                <h3 className="text-2xl font-bold mb-4 text-stone-900">{item.title}</h3>
                                <p className="text-stone-600 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold mb-4 text-stone-900">Visit Our Office</h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-purple-700 to-amber-600 mx-auto mb-4"></div>
                        <p className="text-xl text-stone-600">123 Commonwealth Avenue, Boston, MA 02116</p>
                        <p className="text-stone-600 mt-2">Convenient parking • Accessible location</p>
                    </div>
                    <div className="bg-stone-50 p-4 border-4 border-purple-700 shadow-lg">
                        <div className="aspect-video bg-white flex items-center justify-center">
                            <p className="text-stone-500 text-xl">Map Placeholder</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-20 bg-gradient-to-br from-purple-900 to-amber-900 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-bold mb-6">Protect Your Legacy Today</h2>
                    <p className="text-2xl mb-10">
                        Don't wait to secure your family's future
                    </p>
                    <a href="tel:5552345678" className="inline-block bg-amber-600 text-white px-16 py-5 font-bold hover:bg-amber-700 transition text-2xl shadow-lg">
                        (555) 234-5678
                    </a>
                </div>
            </section>
        </div>
    );
}
