"use client";
import { useState } from "react";
import Image from "next/image";

export default function Contact() {
    const [formData, setFormData] = useState({ name: "", email: "", phone: "", service: "", date: "", message: "" });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Thank you for your message! We'll get back to you soon.");
        setFormData({ name: "", email: "", phone: "", service: "", date: "", message: "" });
    };

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&q=80"
                    alt="Contact us"
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-black/60"></div>
                <div className="relative z-10 text-center">
                    <h1 className="text-5xl font-bold text-[#008080] mb-4 tracking-wider">CONTACT US</h1>
                    <p className="text-xl text-white font-light">GET IN TOUCH TO BOOK YOUR APPOINTMENT</p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-20 bg-[#F5F5F5]">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div className="bg-white p-8 shadow-lg border border-gray-200">
                            <h2 className="text-3xl font-bold mb-6 text-[#333333] tracking-wider">SEND US A MESSAGE</h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-gray-700 mb-2 font-medium tracking-wider">FULL NAME *</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#008080]"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 mb-2 font-medium tracking-wider">EMAIL ADDRESS *</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#008080]"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 mb-2 font-medium tracking-wider">PHONE NUMBER</label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#008080]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 mb-2 font-medium tracking-wider">SERVICE INTERESTED IN</label>
                                    <select
                                        value={formData.service}
                                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                        className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#008080]"
                                    >
                                        <option value="">Select a service</option>
                                        <option value="haircut">Haircut & Style</option>
                                        <option value="color">Hair Color</option>
                                        <option value="spa">Spa Services</option>
                                        <option value="nails">Nail Services</option>
                                        <option value="package">Special Package</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-gray-700 mb-2 font-medium tracking-wider">PREFERRED DATE</label>
                                    <input
                                        type="date"
                                        value={formData.date}
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#008080]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 mb-2 font-medium tracking-wider">MESSAGE *</label>
                                    <textarea
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        rows={4}
                                        className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-[#008080]"
                                        required
                                    ></textarea>
                                </div>
                                <button type="submit" className="w-full bg-[#008080] text-white py-4 font-bold hover:bg-[#006666] transition text-lg tracking-wider">
                                    SEND MESSAGE
                                </button>
                            </form>
                        </div>

                        {/* Contact Information */}
                        <div className="space-y-6">
                            <div className="bg-white p-8 shadow-lg border-l-4 border-[#008080]">
                                <h3 className="text-2xl font-bold mb-4 text-[#333333] tracking-wider">📍 VISIT US</h3>
                                <p className="text-gray-700 mb-2 font-light">123 Beauty Street</p>
                                <p className="text-gray-700 mb-4 font-light">City, State 12345</p>
                                <a href="#" className="text-[#008080] font-bold hover:text-[#006666]">GET DIRECTIONS →</a>
                            </div>

                            <div className="bg-white p-8 shadow-lg border-l-4 border-[#008080]">
                                <h3 className="text-2xl font-bold mb-4 text-[#333333] tracking-wider">📞 CALL US</h3>
                                <p className="text-gray-700 mb-2 font-light">Phone: (555) 123-4567</p>
                                <p className="text-gray-700 mb-2 font-light">Text: (555) 123-4568</p>
                                <p className="text-gray-700 font-light">Email: info@puresalon.com</p>
                            </div>

                            <div className="bg-white p-8 shadow-lg border-l-4 border-[#008080]">
                                <h3 className="text-2xl font-bold mb-4 text-[#333333] tracking-wider">🕐 BUSINESS HOURS</h3>
                                <div className="space-y-2 text-gray-700 font-light">
                                    <div className="flex justify-between">
                                        <span>Monday - Friday</span>
                                        <span className="font-semibold">9:00 AM - 8:00 PM</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Saturday</span>
                                        <span className="font-semibold">9:00 AM - 6:00 PM</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Sunday</span>
                                        <span className="font-semibold">10:00 AM - 5:00 PM</span>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white p-8 shadow-lg border-l-4 border-[#008080]">
                                <h3 className="text-2xl font-bold mb-4 text-[#333333] tracking-wider">💬 FOLLOW US</h3>
                                <div className="flex space-x-4">
                                    <a href="#" className="text-3xl hover:text-[#008080] transition">📘</a>
                                    <a href="#" className="text-3xl hover:text-[#008080] transition">📷</a>
                                    <a href="#" className="text-3xl hover:text-[#008080] transition">🐦</a>
                                    <a href="#" className="text-3xl hover:text-[#008080] transition">📌</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-[#333333] tracking-wider">FIND US</h2>
                    <div className="aspect-video bg-gradient-to-br from-[#006666] to-[#008080] shadow-lg flex items-center justify-center">
                        <div className="text-center text-white">
                            <div className="text-6xl mb-4">🗺️</div>
                            <p className="font-bold text-xl tracking-wider">INTERACTIVE MAP</p>
                            <p className="text-sm font-light">123 Beauty Street, City, State 12345</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-20 bg-[#F5F5F5]">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-[#333333] tracking-wider">FREQUENTLY ASKED QUESTIONS</h2>
                    <div className="space-y-6">
                        <div className="bg-white p-6 shadow-lg border border-gray-200">
                            <h3 className="text-xl font-bold mb-3 text-[#333333] tracking-wider">HOW DO I BOOK AN APPOINTMENT?</h3>
                            <p className="text-gray-700 font-light">You can book by calling us at (555) 123-4567, filling out the contact form above, or visiting us in person. We recommend booking in advance for your preferred time slot.</p>
                        </div>
                        <div className="bg-white p-6 shadow-lg border border-gray-200">
                            <h3 className="text-xl font-bold mb-3 text-[#333333] tracking-wider">WHAT IS YOUR CANCELLATION POLICY?</h3>
                            <p className="text-gray-700 font-light">We require 24-hour notice for cancellations or rescheduling. Late cancellations may be subject to a 50% service fee.</p>
                        </div>
                        <div className="bg-white p-6 shadow-lg border border-gray-200">
                            <h3 className="text-xl font-bold mb-3 text-[#333333] tracking-wider">DO YOU OFFER CONSULTATIONS?</h3>
                            <p className="text-gray-700 font-light">Yes! All color services include a complimentary consultation. We also offer standalone consultations for $25, which is credited toward your service.</p>
                        </div>
                        <div className="bg-white p-6 shadow-lg border border-gray-200">
                            <h3 className="text-xl font-bold mb-3 text-[#333333] tracking-wider">WHAT PAYMENT METHODS DO YOU ACCEPT?</h3>
                            <p className="text-gray-700 font-light">We accept cash, all major credit cards, and digital payments including Apple Pay and Google Pay.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-[#333333] text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-white mb-6 tracking-wider">READY TO BOOK?</h2>
                    <p className="text-xl text-gray-400 mb-8 font-light">Call us now or send a message to schedule your appointment</p>
                    <a href="tel:5551234567" className="bg-[#008080] text-white px-8 py-4 text-lg font-bold hover:bg-[#006666] transition inline-block">
                        CALL (555) 123-4567
                    </a>
                </div>
            </section>
        </div>
    );
}
