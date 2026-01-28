"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full bg-white shadow-md z-50 border-b-4 border-rose-400">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="text-2xl font-bold flex items-center gap-2">
                        <span className="text-3xl">🌸</span>
                        <div>
                            <span className="text-rose-500">Serenity</span>
                            <span className="text-purple-600"> Women's Health</span>
                        </div>
                    </Link>

                    <div className="hidden md:flex space-x-8 font-semibold">
                        <Link href="/" className="text-gray-700 hover:text-rose-500 transition">Home</Link>
                        <Link href="/services" className="text-gray-700 hover:text-rose-500 transition">Services</Link>
                        <Link href="/doctors" className="text-gray-700 hover:text-rose-500 transition">Our Doctors</Link>
                        <Link href="/about" className="text-gray-700 hover:text-rose-500 transition">About</Link>
                        <Link href="/contact" className="bg-gradient-to-r from-rose-500 to-purple-500 text-white px-6 py-2 rounded-full hover:shadow-lg transition">Book Appointment</Link>
                    </div>

                    <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
                        </svg>
                    </button>
                </div>

                {isOpen && (
                    <div className="md:hidden pb-4 border-t border-gray-200 mt-2 pt-4">
                        <Link href="/" className="block py-2 text-gray-700 hover:text-rose-500">Home</Link>
                        <Link href="/services" className="block py-2 text-gray-700 hover:text-rose-500">Services</Link>
                        <Link href="/doctors" className="block py-2 text-gray-700 hover:text-rose-500">Our Doctors</Link>
                        <Link href="/about" className="block py-2 text-gray-700 hover:text-rose-500">About</Link>
                        <Link href="/contact" className="block py-2 text-gray-700 hover:text-rose-500">Book Appointment</Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
