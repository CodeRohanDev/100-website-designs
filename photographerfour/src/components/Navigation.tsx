"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full bg-white/90 backdrop-blur-md shadow-sm z-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="text-2xl font-bold text-teal-600">
                        Artisan Shots
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8">
                        <Link href="/" className="text-gray-700 hover:text-teal-600 transition font-medium">
                            Home
                        </Link>
                        <Link href="/portfolio" className="text-gray-700 hover:text-teal-600 transition font-medium">
                            Portfolio
                        </Link>
                        <Link href="/about" className="text-gray-700 hover:text-teal-600 transition font-medium">
                            About
                        </Link>
                        <Link href="/services" className="text-gray-700 hover:text-teal-600 transition font-medium">
                            Services
                        </Link>
                        <Link href="/contact" className="text-gray-700 hover:text-teal-600 transition font-medium">
                            Contact
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-gray-700"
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
                        <Link href="/" className="block py-2 text-gray-700 hover:text-teal-600">
                            Home
                        </Link>
                        <Link href="/portfolio" className="block py-2 text-gray-700 hover:text-teal-600">
                            Portfolio
                        </Link>
                        <Link href="/about" className="block py-2 text-gray-700 hover:text-teal-600">
                            About
                        </Link>
                        <Link href="/services" className="block py-2 text-gray-700 hover:text-teal-600">
                            Services
                        </Link>
                        <Link href="/contact" className="block py-2 text-gray-700 hover:text-teal-600">
                            Contact
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
