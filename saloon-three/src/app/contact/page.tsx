"use client";
import { useState } from "react";

export default function Contact() {
    const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Thank you for your message! We'll get back to you soon.");
        setFormData({ name: "", email: "", phone: "", message: "" });
    };

    return (
        <div className="min-h-screen bg-[#FAF3E0] py-20">
            <div className="max-w-6xl mx-auto px-4">
                <h1 className="text-5xl font-bold text-center mb-4 text-[#2D5016]">Contact Us</h1>
                <p className="text-center text-xl text-[#8B7355] mb-12">Get in touch to book your appointment</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="bg-white p-8 rounded-lg shadow-lg">
                        <h2 className="text-2xl font-bold mb-6 text-[#2D5016]">Send us a message</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-[#8B7355] mb-2">Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-2 border border-[#87A96B] rounded-lg focus:outline-none focus:border-[#2D5016]"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-[#8B7355] mb-2">Email</label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full px-4 py-2 border border-[#87A96B] rounded-lg focus:outline-none focus:border-[#2D5016]"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-[#8B7355] mb-2">Phone</label>
                                <input
                                    type="tel"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    className="w-full px-4 py-2 border border-[#87A96B] rounded-lg focus:outline-none focus:border-[#2D5016]"
                                />
                            </div>
                            <div>
                                <label className="block text-[#8B7355] mb-2">Message</label>
                                <textarea
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    rows={4}
                                    className="w-full px-4 py-2 border border-[#87A96B] rounded-lg focus:outline-none focus:border-[#2D5016]"
                                    required
                                ></textarea>
                            </div>
                            <button type="submit" className="w-full bg-[#2D5016] text-[#FAF3E0] py-3 rounded-lg font-bold hover:bg-[#87A96B] transition">
                                Send Message
                            </button>
                        </form>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-[#87A96B]">
                            <h3 className="text-xl font-bold mb-4 text-[#2D5016]">Visit Us</h3>
                            <p className="text-[#8B7355]">123 Beauty Street</p>
                            <p className="text-[#8B7355]">City, State 12345</p>
                        </div>
                        <div className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-[#87A96B]">
                            <h3 className="text-xl font-bold mb-4 text-[#2D5016]">Call Us</h3>
                            <p className="text-[#8B7355]">Phone: (555) 123-4567</p>
                            <p className="text-[#8B7355]">Email: info@naturestouch.com</p>
                        </div>
                        <div className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-[#87A96B]">
                            <h3 className="text-xl font-bold mb-4 text-[#2D5016]">Hours</h3>
                            <p className="text-[#8B7355]">Monday - Friday: 9am - 8pm</p>
                            <p className="text-[#8B7355]">Saturday: 9am - 6pm</p>
                            <p className="text-[#8B7355]">Sunday: 10am - 5pm</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
