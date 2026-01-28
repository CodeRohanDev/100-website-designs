import Link from "next/link";
import Image from "next/image";

export default function Contact() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center bg-gradient-to-br from-teal-600 to-orange-500">
                <div className="max-w-7xl mx-auto px-4 text-white">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">
                        Contact Us
                    </h1>
                    <p className="text-2xl max-w-3xl">
                        Schedule your free consultation today and take the first step toward your American dream
                    </p>
                </div>
            </section>

            {/* Contact Banner */}
            <section className="bg-gradient-to-r from-orange-500 to-teal-600 py-8">
                <div className="max-w-7xl mx-auto px-4 text-center text-white">
                    <p className="text-2xl font-bold mb-2">
                        📞 Call Us Today for a Free Consultation
                    </p>
                    <a href="tel:5557890123" className="text-4xl font-bold hover:text-orange-200 transition">
                        (555) 789-0123
                    </a>
                    <p className="mt-4 text-lg">Se habla español • Falamos português • Kreyòl Ayisyen</p>
                </div>
            </section>

            {/* Contact Info & Form */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Information */}
                        <div>
                            <h2 className="text-4xl font-bold mb-8 text-gray-900">Get In Touch</h2>

                            <div className="space-y-8">
                                <div className="bg-gradient-to-br from-teal-50 to-white p-8 rounded-2xl shadow-lg">
                                    <h3 className="text-2xl font-bold mb-4 text-teal-700">Office Location</h3>
                                    <p className="text-xl mb-2 font-semibold">New Horizons Immigration Law</p>
                                    <p className="text-gray-700 text-lg">456 Liberty Avenue</p>
                                    <p className="text-gray-700 text-lg">Miami, FL 33130</p>
                                </div>

                                <div className="bg-gradient-to-br from-orange-50 to-white p-8 rounded-2xl shadow-lg">
                                    <h3 className="text-2xl font-bold mb-4 text-orange-600">Phone & Email</h3>
                                    <a href="tel:5557890123" className="text-2xl font-bold hover:text-orange-700 transition block mb-2">
                                        (555) 789-0123
                                    </a>
                                    <a href="mailto:info@newhorizonslaw.com" className="text-lg hover:text-orange-600 transition block">
                                        info@newhorizonslaw.com
                                    </a>
                                    <p className="text-gray-600 mt-4">
                                        We respond to all inquiries within 24 hours
                                    </p>
                                </div>

                                <div className="bg-gradient-to-br from-teal-50 to-white p-8 rounded-2xl shadow-lg">
                                    <h3 className="text-2xl font-bold mb-4 text-teal-700">Office Hours</h3>
                                    <div className="text-gray-700 space-y-2 text-lg">
                                        <p><span className="font-bold">Monday - Friday:</span> 9:00 AM - 6:00 PM</p>
                                        <p><span className="font-bold">Saturday:</span> 10:00 AM - 3:00 PM</p>
                                        <p><span className="font-bold">Sunday:</span> By Appointment</p>
                                        <p className="text-teal-600 font-bold mt-4">Evening appointments available</p>
                                    </div>
                                </div>

                                <div className="bg-gradient-to-br from-orange-50 to-white p-8 rounded-2xl shadow-lg">
                                    <h3 className="text-2xl font-bold mb-4 text-orange-600">Languages We Speak</h3>
                                    <div className="flex flex-wrap gap-3">
                                        {["English", "Español", "Português", "Kreyòl", "中文", "العربية", "Français"].map((lang, i) => (
                                            <span key={i} className="bg-white px-4 py-2 rounded-full text-gray-700 font-semibold shadow">
                                                {lang}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="bg-gradient-to-br from-teal-50 to-orange-50 p-10 rounded-2xl shadow-xl">
                            <h2 className="text-4xl font-bold mb-8 text-gray-900">Request Free Consultation</h2>
                            <form className="space-y-6">
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Full Name *</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 bg-white border-2 border-gray-300 rounded-lg focus:border-teal-600 outline-none text-gray-900"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Phone Number *</label>
                                    <input
                                        type="tel"
                                        className="w-full px-4 py-3 bg-white border-2 border-gray-300 rounded-lg focus:border-teal-600 outline-none text-gray-900"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Email *</label>
                                    <input
                                        type="email"
                                        className="w-full px-4 py-3 bg-white border-2 border-gray-300 rounded-lg focus:border-teal-600 outline-none text-gray-900"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Preferred Language</label>
                                    <select className="w-full px-4 py-3 bg-white border-2 border-gray-300 rounded-lg focus:border-teal-600 outline-none text-gray-900">
                                        <option>English</option>
                                        <option>Español</option>
                                        <option>Português</option>
                                        <option>Kreyòl Ayisyen</option>
                                        <option>中文 (Chinese)</option>
                                        <option>العربية (Arabic)</option>
                                        <option>Français</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Type of Immigration Case *</label>
                                    <select className="w-full px-4 py-3 bg-white border-2 border-gray-300 rounded-lg focus:border-teal-600 outline-none text-gray-900">
                                        <option>Select Case Type</option>
                                        <option>Family-Based Immigration</option>
                                        <option>Employment Visa</option>
                                        <option>Student Visa</option>
                                        <option>Citizenship/Naturalization</option>
                                        <option>Deportation Defense</option>
                                        <option>Asylum/Refugee</option>
                                        <option>DACA</option>
                                        <option>Waivers</option>
                                        <option>Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2 text-gray-700">Tell Us About Your Case *</label>
                                    <textarea
                                        rows={6}
                                        className="w-full px-4 py-3 bg-white border-2 border-gray-300 rounded-lg focus:border-teal-600 outline-none text-gray-900"
                                        placeholder="Please provide details about your immigration situation..."
                                        required
                                    ></textarea>
                                </div>
                                <div className="bg-white p-4 rounded-lg border-l-4 border-teal-600">
                                    <p className="text-sm text-gray-700">
                                        <span className="text-teal-600 font-bold">Confidential:</span> All consultations are completely confidential and protected by attorney-client privilege.
                                    </p>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-teal-600 to-orange-500 text-white px-8 py-4 rounded-full font-bold hover:shadow-lg transition text-lg"
                                >
                                    Request Free Consultation
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Contact Us */}
            <section className="py-20 bg-gradient-to-br from-teal-50 to-orange-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold mb-4 text-gray-900">What to Expect</h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-teal-600 to-orange-500 mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: "📞",
                                title: "Free Consultation",
                                desc: "Your first consultation is completely free. We'll discuss your case, answer your questions, and explain your options."
                            },
                            {
                                icon: "🗣️",
                                title: "Your Language",
                                desc: "Speak with an attorney in your preferred language. We provide services in Spanish, Portuguese, Haitian Creole, and more."
                            },
                            {
                                icon: "🤝",
                                title: "No Pressure",
                                desc: "We'll never pressure you to hire us. Our goal is to help you understand your options and make the best decision for your family."
                            }
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl shadow-lg text-center">
                                <div className="text-5xl mb-4">{item.icon}</div>
                                <h3 className="text-2xl font-bold mb-4 text-gray-900">{item.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold mb-4 text-gray-900">Visit Our Office</h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-teal-600 to-orange-500 mx-auto mb-4"></div>
                        <p className="text-xl text-gray-600">456 Liberty Avenue, Miami, FL 33130</p>
                        <p className="text-gray-600 mt-2">Free parking available • Wheelchair accessible</p>
                    </div>
                    <div className="bg-gradient-to-br from-teal-50 to-orange-50 p-4 rounded-2xl shadow-lg">
                        <div className="aspect-video bg-white rounded-xl flex items-center justify-center">
                            <p className="text-gray-500 text-xl">Map Placeholder</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="py-20 bg-gradient-to-r from-teal-600 to-orange-500 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-bold mb-6">Your Journey Starts Today</h2>
                    <p className="text-2xl mb-10">
                        Don't wait—contact us now for your free consultation
                    </p>
                    <a href="tel:5557890123" className="inline-block bg-white text-teal-600 px-16 py-5 rounded-full font-bold hover:bg-gray-100 transition text-2xl shadow-lg">
                        (555) 789-0123
                    </a>
                </div>
            </section>
        </div>
    );
}
