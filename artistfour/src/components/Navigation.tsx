"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full bg-amber-50 border-b-4 border-amber-800 shadow-lg z-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="text-3xl font-serif font-bold text-amber-900">
                        Vintage Arts
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8">
                        <Link href="/" className="text-amber-900 font-serif hover:text-amber-700 transition">
                            Home
                        </Link>
                        <Link href="/portfolio" className="text-amber-900 font-serif hover:text-amber-700 transition">
                            Portfolio
                        </Link>
                        <Link href="/about" className="text-amber-900 font-serif hover:text-amber-700 transition">
                            About
                        </Link>
                        <Link href="/services" className="text-amber-900 font-serif hover:text-amber-700 transition">
                            Services
                        </Link>
                        <Link href="/contact" className="text-amber-900 font-serif hover:text-amber-700 transition">
                            Contact
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-amber-900"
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
                    <div className="md:hidden pb-4">
                        <Link href="/" className="block py-2 text-amber-900 font-serif hover:text-amber-700">
                            Home
                        </Link>
                        <Link href="/portfolio" className="block py-2 text-amber-900 font-serif hover:text-amber-700">
                            Portfolio
                        </Link>
                        <Link href="/about" className="block py-2 text-amber-900 font-serif hover:text-amber-700">
                            About
                        </Link>
                        <Link href="/services" className="block py-2 text-amber-900 font-serif hover:text-amber-700">
                            Services
                        </Link>
                        <Link href="/contact" className="block py-2 text-amber-900 font-serif hover:text-amber-700">
                            Contact
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
