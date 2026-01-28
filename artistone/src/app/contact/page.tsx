"use client";
import { useState } from "react";
import Image from "next/image";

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
        <div className="min-h-screen bg-black text-white">
            {/* Hero */}
            <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1920&q=80"
                    alt="Contact"
                    fill
                    className="object-cover opacity-20"
                />
                <div className="relative z-10 text-center px-4">
                    <h1 className="text-6xl font-bold mb-4">GET IN <span className="text-orange-500">TOUCH</span></h1>
                    <p className="text-xl text-gray-400">Let's create something amazing together</p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-20 bg-zinc-900">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Form */}
                        <div className="bg-black p-8 border-2 border-zinc-800">
                            <h2 className="text-3xl font-bold mb-6">SEND A <span className="text-orange-500">MESSAGE</span></h2>
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-gray-400 mb-2 font-bold">NAME *</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 bg-zinc-900 border-2 border-zinc-800 focus:border-orange-500 outline-none text-white"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-400 mb-2 font-bold">EMAIL *</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-4 py-3 bg-zinc-900 border-2 border-zinc-800 focus:border-orange-500 outline-none text-white"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-400 mb-2 font-bold">PHONE</label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full px-4 py-3 bg-zinc-900 border-2 border-zinc-800 focus:border-orange-500 outline-none text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-400 mb-2 font-bold">SERVICE INTERESTED IN</label>
                                    <select
                                        value={formData.service}
                                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                        className="w-full px-4 py-3 bg-zinc-900 border-2 border-zinc-800 focus:border-orange-500 outline-none text-white"
                                    >
                                        <option value="">Select a service</option>
                                        <option value="custom">Custom Artwork</option>
                                        <option value="direction">Art Direction</option>
                                        <option value="portrait">Portrait Commission</option>
                                        <option value="digital">Digital Illustration</option>
                                        <option value="mural">Mural & Installation</option>
                                        <option value="consultation">Art Consultation</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-400 mb-2 font-bold">BUDGET RANGE</label>
                                    <select
                                        value={formData.budget}
                                        onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                                        className="w-full px-4 py-3 bg-zinc-900 border-2 border-zinc-800 focus:border-orange-500 outline-none text-white"
                                    >
                                        <option value="">Select budget</option>
                                        <option value="500-1000">$500 - $1,000</option>
                                        <option value="1000-3000">$1,000 - $3,000</option>
                                        <option value="3000-5000">$3,000 - $5,000</option>
                                        <option value="5000+">$5,000+</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-400 mb-2 font-bold">MESSAGE *</label>
                                    <textarea
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        rows={5}
                                        className="w-full px-4 py-3 bg-zinc-900 border-2 border-zinc-800 focus:border-orange-500 outline-none text-white"
                                        required
                                    ></textarea>
                                </div>
                                <button type="submit" className="w-full bg-orange-500 text-black py-4 font-bold hover:bg-orange-600 transition text-lg">
                                    SEND MESSAGE
                                </button>
                            </form>
                        </div>

                        {/* Contact Info */}
                        <div className="space-y-8">
                            <div className="bg-black p-8 border-2 border-zinc-800 border-l-4 border-l-orange-500">
                                <h3 className="text-2xl font-bold mb-4 text-orange-500">📧 EMAIL</h3>
                                <p className="text-gray-300 text-lg">hello@artistone.com</p>
                                <p className="text-gray-300 text-lg">commissions@artistone.com</p>
                            </div>

                            <div className="bg-black p-8 border-2 border-zinc-800 border-l-4 border-l-orange-500">
                                <h3 className="text-2xl font-bold mb-4 text-orange-500">📱 PHONE</h3>
                                <p className="text-gray-300 text-lg">+1 (555) 123-4567</p>
                                <p className="text-gray-400">Mon-Fri: 9AM - 6PM EST</p>
                            </div>

                            <div className="bg-black p-8 border-2 border-zinc-800 border-l-4 border-l-orange-500">
                                <h3 className="text-2xl font-bold mb-4 text-orange-500">📍 STUDIO</h3>
                                <p className="text-gray-300 text-lg">123 Creative Street</p>
                                <p className="text-gray-300 text-lg">New York, NY 10001</p>
                                <p className="text-gray-400 mt-2">By appointment only</p>
                            </div>

                            <div className="bg-black p-8 border-2 border-zinc-800 border-l-4 border-l-orange-500">
                                <h3 className="text-2xl font-bold mb-4 text-orange-500">🌐 SOCIAL</h3>
                                <div className="flex gap-4">
                                    <a href="#" className="text-4xl hover:text-orange-500 transition">📷</a>
                                    <a href="#" className="text-4xl hover:text-orange-500 transition">🎨</a>
                                    <a href="#" className="text-4xl hover:text-orange-500 transition">💼</a>
                                    <a href="#" className="text-4xl hover:text-orange-500 transition">🐦</a>
                                </div>
                            </div>

                            <div className="bg-gradient-to-r from-orange-600 to-orange-500 p-8">
                                <h3 className="text-2xl font-bold mb-4 text-black">⚡ RESPONSE TIME</h3>
                                <p className="text-black text-lg">I typically respond within 24 hours during business days.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map */}
            <section className="py-20 bg-black">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-bold text-center mb-12">FIND MY <span className="text-orange-500">STUDIO</span></h2>
                    <div className="aspect-video bg-zinc-900 flex items-center justify-center border-4 border-orange-500">
                        <div className="text-center">
                            <div className="text-6xl mb-4">🗺️</div>
                            <p className="text-2xl font-bold text-orange-500">STUDIO LOCATION</p>
                            <p className="text-gray-400">123 Creative Street, New York, NY 10001</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-zinc-900 text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold mb-6">PREFER TO <span className="text-orange-500">CALL?</span></h2>
                    <p className="text-xl text-gray-400 mb-8">Give me a call and let's discuss your project</p>
                    <a href="tel:+15551234567" className="inline-block bg-orange-500 text-black px-12 py-4 text-lg font-bold hover:bg-orange-600 transition">
                        CALL NOW: +1 (555) 123-4567
                    </a>
                </div>
            </section>
        </div>
    );
}
