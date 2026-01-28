"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full bg-blue-950 shadow-lg z-50 border-b-4 border-teal-500">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="text-2xl font-bold text-white flex items-center gap-2">
                        <span className="text-3xl">🏃</span>
                        <div>
                            <span className="text-teal-400">ActiveLife</span>
                            <div className="text-sm font-normal">Orthopedics & Sports Medicine</div>
                        </div>
                    </Link>

                    <div className="hidden md:flex space-x-8 font-semibold text-white">
                        <Link href="/" className="hover:text-teal-400 transition">Home</Link>
                        <Link href="/services" className="hover:text-teal-400 transition">Services</Link>
                        <Link href="/doctors" className="hover:text-teal-400 transition">Specialists</Link>
                        <Link href="/about" className="hover:text-teal-400 transition">About</Link>
                        <Link href="/contact" className="bg-teal-500 text-white px-6 py-2 rounded hover:bg-teal-600 transition">Schedule Appointment</Link>
                    </div>

                    <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
                        </svg>
                    </button>
                </div>

                {isOpen && (
                    <div className="md:hidden pb-4 border-t border-blue-800 mt-2 pt-4 text-white">
                        <Link href="/" className="block py-2 hover:text-teal-400">Home</Link>
                        <Link href="/services" className="block py-2 hover:text-teal-400">Services</Link>
                        <Link href="/doctors" className="block py-2 hover:text-teal-400">Specialists</Link>
                        <Link href="/about" className="block py-2 hover:text-teal-400">About</Link>
                        <Link href="/contact" className="block py-2 hover:text-teal-400">Schedule Appointment</Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
