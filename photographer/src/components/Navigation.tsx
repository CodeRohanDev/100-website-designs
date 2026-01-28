"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm z-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="text-2xl font-light tracking-widest text-gray-900">
                        LENS & LIGHT
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-12">
                        <Link href="/" className="text-gray-700 hover:text-gray-900 transition font-light tracking-wide">
                            Home
                        </Link>
                        <Link href="/portfolio" className="text-gray-700 hover:text-gray-900 transition font-light tracking-wide">
                            Portfolio
                        </Link>
                        <Link href="/about" className="text-gray-700 hover:text-gray-900 transition font-light tracking-wide">
                            About
                        </Link>
                        <Link href="/services" className="text-gray-700 hover:text-gray-900 transition font-light tracking-wide">
                            Services
                        </Link>
                        <Link href="/contact" className="text-gray-700 hover:text-gray-900 transition font-light tracking-wide">
                            Contact
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-gray-900"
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
                    <div className="md:hidden pb-4 border-t border-gray-200 mt-2 pt-4">
                        <Link href="/" className="block py-2 text-gray-700 hover:text-gray-900 font-light">
                            Home
                        </Link>
                        <Link href="/portfolio" className="block py-2 text-gray-700 hover:text-gray-900 font-light">
                            Portfolio
                        </Link>
                        <Link href="/about" className="block py-2 text-gray-700 hover:text-gray-900 font-light">
                            About
                        </Link>
                        <Link href="/services" className="block py-2 text-gray-700 hover:text-gray-900 font-light">
                            Services
                        </Link>
                        <Link href="/contact" className="block py-2 text-gray-700 hover:text-gray-900 font-light">
                            Contact
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
