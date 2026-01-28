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
                    src="https://images.unsplash.com/photo-1562322140-8baeececf3df?w=1920&q=80"
                    alt="Contact us"
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#FF69B4]/80 to-[#FFB6C1]/80"></div>
                <div className="relative z-10 text-center">
                    <h1 className="text-5xl font-bold text-white mb-4">Contact Us</h1>
                    <p className="text-xl text-white">Get in touch to book your appointment</p>
                </div>
            </section>

            {/* Contact Form & Info */}
            <section className="py-20 bg-[#FFF0F5]">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                            <h2 className="text-3xl font-bold mb-6 text-[#FF69B4]">Send us a message</h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-gray-700 mb-2 font-medium">Full Name *</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-[#FFB6C1] rounded-lg focus:outline-none focus:border-[#FF69B4]"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 mb-2 font-medium">Email Address *</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-[#FFB6C1] rounded-lg focus:outline-none focus:border-[#FF69B4]"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 mb-2 font-medium">Phone Number</label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-[#FFB6C1] rounded-lg focus:outline-none focus:border-[#FF69B4]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 mb-2 font-medium">Service Interested In</label>
                                    <select
                                        value={formData.service}
                                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-[#FFB6C1] rounded-lg focus:outline-none focus:border-[#FF69B4]"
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
                                    <label className="block text-gray-700 mb-2 font-medium">Preferred Date</label>
                                    <input
                                        type="date"
                                        value={formData.date}
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        className="w-full px-4 py-3 border-2 border-[#FFB6C1] rounded-lg focus:outline-none focus:border-[#FF69B4]"
                                    />
                                </div>
                                <div>
                                    <label className="block text-gray-700 mb-2 font-medium">Message *</label>
                                    <textarea
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        rows={4}
                                        className="w-full px-4 py-3 border-2 border-[#FFB6C1] rounded-lg focus:outline-none focus:border-[#FF69B4]"
                                        required
                                    ></textarea>
                                </div>
                                <button type="submit" className="w-full bg-[#FF69B4] text-white py-4 rounded-full font-bold hover:bg-[#FF1493] transition text-lg">
                                    Send Message
                                </button>
                            </form>
                        </div>

                        {/* Contact Information */}
                        <div className="space-y-6">
                            <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                                <h3 className="text-2xl font-bold mb-4 text-[#FF69B4]">📍 Visit Us</h3>
                                <p className="text-gray-700 mb-2">123 Beauty Street</p>
                                <p className="text-gray-700 mb-4">City, State 12345</p>
                                <a href="#" className="text-[#FF69B4] font-bold hover:text-[#FF1493]">Get Directions →</a>
                            </div>

                            <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                                <h3 className="text-2xl font-bold mb-4 text-[#FF69B4]">📞 Call Us</h3>
                                <p className="text-gray-700 mb-2">Phone: (555) 123-4567</p>
                                <p className="text-gray-700 mb-2">Text: (555) 123-4568</p>
                                <p className="text-gray-700">Email: info@bloombeauty.com</p>
                            </div>

                            <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                                <h3 className="text-2xl font-bold mb-4 text-[#FF69B4]">🕐 Business Hours</h3>
                                <div className="space-y-2 text-gray-700">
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

                            <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                                <h3 className="text-2xl font-bold mb-4 text-[#FF69B4]">💬 Follow Us</h3>
                                <div className="flex space-x-4">
                                    <a href="#" className="text-3xl hover:text-[#FF69B4] transition">📘</a>
                                    <a href="#" className="text-3xl hover:text-[#FF69B4] transition">📷</a>
                                    <a href="#" className="text-3xl hover:text-[#FF69B4] transition">🐦</a>
                                    <a href="#" className="text-3xl hover:text-[#FF69B4] transition">📌</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-[#FF69B4]">Find Us</h2>
                    <div className="aspect-video bg-gradient-to-br from-[#FF69B4] to-[#FFB6C1] rounded-2xl shadow-lg flex items-center justify-center">
                        <div className="text-center text-white">
                            <div className="text-6xl mb-4">🗺️</div>
                            <p className="font-bold text-xl">Interactive Map</p>
                            <p className="text-sm">123 Beauty Street, City, State 12345</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-20 bg-[#FFF0F5]">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-[#FF69B4]">Frequently Asked Questions</h2>
                    <div className="space-y-6">
                        <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                            <h3 className="text-xl font-bold mb-3 text-[#FF69B4]">How do I book an appointment?</h3>
                            <p className="text-gray-700">You can book by calling us at (555) 123-4567, filling out the contact form above, or visiting us in person. We recommend booking in advance for your preferred time slot.</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                            <h3 className="text-xl font-bold mb-3 text-[#FF69B4]">What is your cancellation policy?</h3>
                            <p className="text-gray-700">We require 24-hour notice for cancellations or rescheduling. Late cancellations may be subject to a 50% service fee.</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                            <h3 className="text-xl font-bold mb-3 text-[#FF69B4]">Do you offer consultations?</h3>
                            <p className="text-gray-700">Yes! All color services include a complimentary consultation. We also offer standalone consultations for $25, which is credited toward your service.</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                            <h3 className="text-xl font-bold mb-3 text-[#FF69B4]">What payment methods do you accept?</h3>
                            <p className="text-gray-700">We accept cash, all major credit cards, and digital payments including Apple Pay and Google Pay.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-[#FF69B4] to-[#FFB6C1] text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-white mb-6">Ready to Book?</h2>
                    <p className="text-xl text-white mb-8">Call us now or send a message to schedule your appointment</p>
                    <a href="tel:5551234567" className="bg-white text-[#FF69B4] px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition inline-block shadow-lg">
                        Call (555) 123-4567
                    </a>
                </div>
            </section>
        </div>
    );
}
