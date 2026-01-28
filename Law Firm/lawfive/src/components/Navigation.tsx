"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full bg-stone-50 shadow-md z-50 border-b-2 border-purple-700">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="text-2xl font-bold">
                        <span className="text-purple-700">Legacy & Trust</span>
                        <span className="text-amber-600"> Estate Planning</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8 font-semibold text-sm">
                        <Link href="/" className="text-stone-700 hover:text-purple-700 transition">
                            Home
                        </Link>
                        <Link href="/about" className="text-stone-700 hover:text-purple-700 transition">
                            About
                        </Link>
                        <Link href="/practice-areas" className="text-stone-700 hover:text-purple-700 transition">
                            Services
                        </Link>
                        <Link href="/attorneys" className="text-stone-700 hover:text-purple-700 transition">
                            Our Team
                        </Link>
                        <Link href="/contact" className="bg-purple-700 text-white px-6 py-2 hover:bg-purple-800 transition">
                            Contact Us
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden pb-4 border-t border-purple-200 mt-2 pt-4">
                        <Link href="/" className="block py-2 text-stone-700 hover:text-purple-700">
                            Home
                        </Link>
                        <Link href="/about" className="block py-2 text-stone-700 hover:text-purple-700">
                            About
                        </Link>
                        <Link href="/practice-areas" className="block py-2 text-stone-700 hover:text-purple-700">
                            Services
                        </Link>
                        <Link href="/attorneys" className="block py-2 text-stone-700 hover:text-purple-700">
                            Our Team
                        </Link>
                        <Link href="/contact" className="block py-2 text-stone-700 hover:text-purple-700">
                            Contact Us
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
