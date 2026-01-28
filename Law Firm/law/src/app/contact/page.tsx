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
            <section className="py-20 bg-slate-900 text-white">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
                    <div className="w-24 h-1 bg-amber-600 mx-auto mb-4"></div>
                    <p className="text-xl max-w-3xl mx-auto">
                        Get in touch for a confidential consultation
                    </p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Form */}
                        <div>
                            <h2 className="text-3xl font-bold mb-8 text-slate-900">Send Us a Message</h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-300 focus:border-amber-600 focus:outline-none"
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
                                        className="w-full px-4 py-3 border border-gray-300 focus:border-amber-600 focus:outline-none"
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
                                        className="w-full px-4 py-3 border border-gray-300 focus:border-amber-600 focus:outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Subject *</label>
                                    <select
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 border border-gray-300 focus:border-amber-600 focus:outline-none"
                                        required
                                    >
                                        <option value="">Select a subject</option>
                                        <option value="corporate">Corporate Law</option>
                                        <option value="litigation">Commercial Litigation</option>
                                        <option value="realestate">Real Estate</option>
                                        <option value="employment">Employment Law</option>
                                        <option value="ip">Intellectual Property</option>
                                        <option value="tax">Tax Law</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">Message *</label>
                                    <textarea
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows={6}
                                        className="w-full px-4 py-3 border border-gray-300 focus:border-amber-600 focus:outline-none"
                                        required
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-amber-600 text-white py-4 font-semibold hover:bg-amber-700 transition"
                                >
                                    Send Message
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div>
                            <h2 className="text-3xl font-bold mb-8 text-slate-900">Get in Touch</h2>
                            <div className="space-y-8">
                                <div className="bg-slate-50 p-8 border-l-4 border-amber-600">
                                    <h3 className="text-xl font-bold mb-4 text-slate-900">Office Location</h3>
                                    <p className="text-gray-700">
                                        123 Legal Plaza, Suite 500<br />
                                        New York, NY 10001
                                    </p>
                                </div>
                                <div className="bg-slate-50 p-8 border-l-4 border-amber-600">
                                    <h3 className="text-xl font-bold mb-4 text-slate-900">Phone</h3>
                                    <p className="text-gray-700">
                                        Main: (555) 123-4567<br />
                                        Fax: (555) 123-4568
                                    </p>
                                </div>
                                <div className="bg-slate-50 p-8 border-l-4 border-amber-600">
                                    <h3 className="text-xl font-bold mb-4 text-slate-900">Email</h3>
                                    <p className="text-gray-700">
                                        info@sterlinglaw.com
                                    </p>
                                </div>
                                <div className="bg-slate-50 p-8 border-l-4 border-amber-600">
                                    <h3 className="text-xl font-bold mb-4 text-slate-900">Office Hours</h3>
                                    <p className="text-gray-700">
                                        Monday - Friday: 9:00 AM - 6:00 PM<br />
                                        Saturday: By Appointment<br />
                                        Sunday: Closed
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Placeholder */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="bg-gray-300 h-96 flex items-center justify-center">
                        <p className="text-gray-600 text-lg">Map Location</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
