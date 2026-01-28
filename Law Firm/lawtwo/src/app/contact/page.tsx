"use client";

import { useState } from "react";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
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
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold mb-6 text-gray-900">Contact Us</h1>
                    <div className="w-24 h-1 bg-emerald-600 mx-auto mb-4"></div>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Schedule your free consultation today
                    </p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Form */}
                        <div>
                            <h2 className="text-3xl font-bold mb-8 text-gray-900">Send Us a Message</h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Email *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Phone</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">How Can We Help? *</label>
                                    <select
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                                        required
                                    >
                                        <option value="">Select a topic</option>
                                        <option value="divorce">Divorce & Separation</option>
                                        <option value="custody">Child Custody</option>
                                        <option value="support">Child Support</option>
                                        <option value="property">Property Division</option>
                                        <option value="prenup">Prenuptial Agreement</option>
                                        <option value="mediation">Mediation</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Tell Us About Your Situation *</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows={6}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:border-emerald-600 focus:outline-none"
                                        required
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-emerald-600 text-white py-4 rounded-lg font-semibold hover:bg-emerald-700 transition"
                                >
                                    Request Free Consultation
                                </button>
                                <p className="text-sm text-gray-600 text-center">
                                    All consultations are confidential and free of charge
                                </p>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <h2 className="text-3xl font-bold mb-8 text-gray-900">Get in Touch</h2>
                            <div className="space-y-8">
                                <div className="bg-emerald-50 p-8 rounded-xl">
                                    <h3 className="text-xl font-semibold mb-4 text-emerald-700">Office Location</h3>
                                    <p className="text-gray-700">
                                        456 Family Court Lane<br />
                                        Boston, MA 02101
                                    </p>
                                </div>
                                <div className="bg-emerald-50 p-8 rounded-xl">
                                    <h3 className="text-xl font-semibold mb-4 text-emerald-700">Phone</h3>
                                    <p className="text-gray-700">
                                        Main: (555) 234-5678<br />
                                        Fax: (555) 234-5679
                                    </p>
                                </div>
                                <div className="bg-emerald-50 p-8 rounded-xl">
                                    <h3 className="text-xl font-semibold mb-4 text-emerald-700">Email</h3>
                                    <p className="text-gray-700">
                                        info@harmonyfamilylaw.com
                                    </p>
                                </div>
                                <div className="bg-emerald-50 p-8 rounded-xl">
                                    <h3 className="text-xl font-semibold mb-4 text-emerald-700">Office Hours</h3>
                                    <p className="text-gray-700">
                                        Monday - Friday: 9:00 AM - 5:00 PM<br />
                                        Saturday: By Appointment<br />
                                        Sunday: Closed<br />
                                        <span className="text-emerald-600 font-semibold mt-2 block">
                                            Emergency consultations available
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-20 bg-emerald-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4 text-gray-900">What to Expect</h2>
                        <div className="w-24 h-1 bg-emerald-600 mx-auto"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: "Free Consultation",
                                desc: "Your first consultation is completely free with no obligation"
                            },
                            {
                                title: "Confidential Discussion",
                                desc: "Everything you share with us is protected by attorney-client privilege"
                            },
                            {
                                title: "Clear Next Steps",
                                desc: "We'll explain your options and help you understand the path forward"
                            }
                        ].map((item, i) => (
                            <div key={i} className="bg-white p-8 rounded-xl text-center">
                                <h3 className="text-xl font-semibold mb-3 text-emerald-700">{item.title}</h3>
                                <p className="text-gray-600">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
