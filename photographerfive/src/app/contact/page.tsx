"use client";

import { useState } from "react";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        service: "",
        date: "",
        message: ""
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    return (
        <div className="min-h-screen bg-neutral-50">
            {/* Hero */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-serif italic mb-6 text-rose-900">Contact</h1>
                    <div className="w-24 h-px bg-rose-800 mx-auto mb-4"></div>
                    <p className="text-xl text-neutral-600">Let's create something timeless together</p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Form */}
                        <div className="bg-white p-12 border border-rose-900/10">
                            <h2 className="text-4xl font-serif italic mb-8 text-rose-900">Inquire</h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-neutral-700 mb-2">Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-rose-900/20 focus:border-rose-800 focus:outline-none bg-neutral-50"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-neutral-700 mb-2">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-rose-900/20 focus:border-rose-800 focus:outline-none bg-neutral-50"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-neutral-700 mb-2">Phone</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-rose-900/20 focus:border-rose-800 focus:outline-none bg-neutral-50"
                                    />
                                </div>
                                <div>
                                    <label className="block text-neutral-700 mb-2">Service of Interest</label>
                                    <select
                                        name="service"
                                        value={formData.service}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-rose-900/20 focus:border-rose-800 focus:outline-none bg-neutral-50"
                                        required
                                    >
                                        <option value="">Select a service</option>
                                        <option value="wedding">Wedding Photography</option>
                                        <option value="portrait">Portrait Session</option>
                                        <option value="event">Event Photography</option>
                                        <option value="fineart">Fine Art Photography</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-neutral-700 mb-2">Preferred Date</label>
                                    <input
                                        type="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-rose-900/20 focus:border-rose-800 focus:outline-none bg-neutral-50"
                                    />
                                </div>
                                <div>
                                    <label className="block text-neutral-700 mb-2">Message</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows={6}
                                        className="w-full px-4 py-3 border border-rose-900/20 focus:border-rose-800 focus:outline-none bg-neutral-50"
                                        required
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-rose-800 text-neutral-50 py-4 hover:bg-rose-900 transition"
                                >
                                    Send Inquiry
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <div className="mb-12">
                                <h2 className="text-4xl font-serif italic mb-6 text-rose-900">Get in Touch</h2>
                                <div className="w-24 h-px bg-rose-800 mb-8"></div>
                                <p className="text-lg text-neutral-700 mb-8 leading-relaxed">
                                    I would be delighted to discuss your photography needs. Whether you're planning a wedding, seeking elegant portraits, or have a unique project in mind, I'm here to help bring your vision to life.
                                </p>
                                <p className="text-lg text-neutral-700 leading-relaxed">
                                    Please fill out the inquiry form, and I will respond within 24-48 hours to schedule a consultation.
                                </p>
                            </div>

                            <div className="bg-white p-10 border border-rose-900/10 mb-8">
                                <h3 className="text-2xl font-serif italic mb-6 text-rose-900">Contact Information</h3>
                                <div className="space-y-4 text-neutral-700">
                                    <div>
                                        <p className="font-medium text-rose-800 mb-1">Email</p>
                                        <p>hello@refinedmoments.com</p>
                                    </div>
                                    <div>
                                        <p className="font-medium text-rose-800 mb-1">Phone</p>
                                        <p>(555) 567-8901</p>
                                    </div>
                                    <div>
                                        <p className="font-medium text-rose-800 mb-1">Studio Location</p>
                                        <p>Available by appointment</p>
                                    </div>
                                    <div>
                                        <p className="font-medium text-rose-800 mb-1">Response Time</p>
                                        <p>Within 24-48 hours</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white p-10 border border-rose-900/10">
                                <h3 className="text-2xl font-serif italic mb-6 text-rose-900">Follow</h3>
                                <div className="flex gap-6">
                                    <a href="#" className="text-neutral-700 hover:text-rose-900 transition">
                                        Instagram
                                    </a>
                                    <a href="#" className="text-neutral-700 hover:text-rose-900 transition">
                                        Facebook
                                    </a>
                                    <a href="#" className="text-neutral-700 hover:text-rose-900 transition">
                                        Pinterest
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-24 bg-neutral-100">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-5xl font-serif italic text-center mb-6 text-rose-900">Frequently Asked Questions</h2>
                    <div className="w-24 h-px bg-rose-800 mx-auto mb-16"></div>
                    <div className="space-y-8">
                        {[
                            {
                                q: "How far in advance should I book?",
                                a: "For weddings, I recommend booking 9-12 months in advance. Portrait and event sessions can typically be scheduled 4-8 weeks ahead."
                            },
                            {
                                q: "Do you travel for sessions?",
                                a: "Yes, I am available for travel both domestically and internationally. Travel fees apply for locations outside the local area."
                            },
                            {
                                q: "What is your editing style?",
                                a: "My editing style emphasizes timeless elegance with refined color palettes, classic tones, and sophisticated post-processing that will remain beautiful for decades."
                            },
                            {
                                q: "How long until I receive my images?",
                                a: "Portrait sessions are delivered within 2-3 weeks. Wedding galleries are completed within 6-8 weeks. Rush delivery is available upon request."
                            },
                            {
                                q: "Do you offer prints?",
                                a: "Yes, I offer museum-quality fine art prints, albums, and framing services. All packages include digital files with print rights."
                            }
                        ].map((faq, i) => (
                            <div key={i} className="bg-white p-8 border border-rose-900/10">
                                <h3 className="text-xl font-serif italic mb-3 text-rose-900">{faq.q}</h3>
                                <p className="text-neutral-600 leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
