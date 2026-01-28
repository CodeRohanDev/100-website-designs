"use client";
import { useState } from "react";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        service: "",
        budget: "",
        message: ""
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Thank you for your message! I'll get back to you within 24 hours.");
        setFormData({ name: "", email: "", phone: "", service: "", budget: "", message: "" });
    };

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="py-32 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p className="text-blue-600 font-light mb-4 tracking-widest">CONTACT</p>
                    <h1 className="text-6xl font-light text-gray-900 mb-6">Let's Connect</h1>
                    <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
                        Ready to start your project? Get in touch today
                    </p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-32">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        {/* Form */}
                        <div>
                            <h2 className="text-4xl font-light mb-8 text-gray-900">Send a Message</h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-gray-600 mb-2 font-light">Name *</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 border border-gray-300 focus:border-blue-600 outline-none font-light"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-600 mb-2 font-light">Email *</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-4 py-3 border border-gray-300 focus:border-blue-600 outline-none font-light"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-600 mb-2 font-light">Phone</label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full px-4 py-3 border border-gray-300 focus:border-blue-600 outline-none font-light"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-600 mb-2 font-light">Service</label>
                                    <select
                                        value={formData.service}
                                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                        className="w-full px-4 py-3 border border-gray-300 focus:border-blue-600 outline-none font-light"
                                    >
                                        <option value="">Select a service</option>
                                        <option value="custom">Custom Artwork</option>
                                        <option value="direction">Art Direction</option>
                                        <option value="portrait">Portrait Commission</option>
                                        <option value="digital">Digital Illustration</option>
                                        <option value="installation">Installation Art</option>
                                        <option value="consultation">Art Consultation</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-600 mb-2 font-light">Budget Range</label>
                                    <select
                                        value={formData.budget}
                                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                                        className="w-full px-4 py-3 border border-gray-300 focus:border-blue-600 outline-none font-light"
                                    >
                                        <option value="">Select budget</option>
                                        <option value="500-1000">$500 - $1,000</option>
                                        <option value="1000-3000">$1,000 - $3,000</option>
                                        <option value="3000-5000">$3,000 - $5,000</option>
                                        <option value="5000+">$5,000+</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-600 mb-2 font-light">Message *</label>
                                    <textarea
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        rows={5}
                                        className="w-full px-4 py-3 border border-gray-300 focus:border-blue-600 outline-none font-light"
                                        required
                                    ></textarea>
                                </div>
                                <button type="submit" className="w-full bg-blue-600 text-white py-4 hover:bg-blue-700 transition font-light">
                                    Send Message
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-12">
                            <div>
                                <h3 className="text-2xl font-light mb-4 text-gray-900">Email</h3>
                                <p className="text-gray-600 font-light text-lg">hello@artisttwo.com</p>
                                <p className="text-gray-600 font-light text-lg">commissions@artisttwo.com</p>
                            </div>

                            <div>
                                <h3 className="text-2xl font-light mb-4 text-gray-900">Phone</h3>
                                <p className="text-gray-600 font-light text-lg">+1 (555) 234-5678</p>
                                <p className="text-gray-500 font-light">Mon-Fri: 9AM - 6PM EST</p>
                            </div>

                            <div>
                                <h3 className="text-2xl font-light mb-4 text-gray-900">Studio</h3>
                                <p className="text-gray-600 font-light text-lg">456 Design Avenue</p>
                                <p className="text-gray-600 font-light text-lg">Los Angeles, CA 90001</p>
                                <p className="text-gray-500 font-light mt-2">By appointment only</p>
                            </div>

                            <div>
                                <h3 className="text-2xl font-light mb-4 text-gray-900">Social</h3>
                                <div className="flex gap-4">
                                    <a href="#" className="w-12 h-12 border border-gray-300 flex items-center justify-center hover:border-blue-600 transition">
                                        <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z" /></svg>
                                    </a>
                                    <a href="#" className="w-12 h-12 border border-gray-300 flex items-center justify-center hover:border-blue-600 transition">
                                        <svg className="w-5 h-5 text-gray-600" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                                    </a>
                                </div>
                            </div>

                            <div className="bg-blue-600 p-8">
                                <h3 className="text-2xl font-light mb-4 text-white">Response Time</h3>
                                <p className="text-white font-light">I typically respond within 24 hours during business days.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map */}
            <section className="py-32 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-light text-center mb-12 text-gray-900">Find My Studio</h2>
                    <div className="aspect-video bg-white border border-gray-200 flex items-center justify-center">
                        <div className="text-center">
                            <div className="w-20 h-20 bg-blue-600 mx-auto mb-6"></div>
                            <p className="text-2xl font-light text-gray-900">Studio Location</p>
                            <p className="text-gray-600 font-light">456 Design Avenue, Los Angeles, CA 90001</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
