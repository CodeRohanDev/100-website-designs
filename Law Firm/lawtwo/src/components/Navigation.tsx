"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full bg-white shadow-md z-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="text-2xl font-semibold text-emerald-700">
                        Harmony Family Law
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8">
                        <Link href="/" className="text-gray-700 hover:text-emerald-600 transition">
                            Home
                        </Link>
                        <Link href="/about" className="text-gray-700 hover:text-emerald-600 transition">
                            About
                        </Link>
                        <Link href="/practice-areas" className="text-gray-700 hover:text-emerald-600 transition">
                            Practice Areas
                        </Link>
                        <Link href="/attorneys" className="text-gray-700 hover:text-emerald-600 transition">
                            Attorneys
                        </Link>
                        <Link href="/contact" className="text-gray-700 hover:text-emerald-600 transition">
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
                        <Link href="/" className="block py-2 text-gray-700 hover:text-emerald-600">
                            Home
                        </Link>
                        <Link href="/about" className="block py-2 text-gray-700 hover:text-emerald-600">
                            About
                        </Link>
                        <Link href="/practice-areas" className="block py-2 text-gray-700 hover:text-emerald-600">
                            Practice Areas
                        </Link>
                        <Link href="/attorneys" className="block py-2 text-gray-700 hover:text-emerald-600">
                            Attorneys
                        </Link>
                        <Link href="/contact" className="block py-2 text-gray-700 hover:text-emerald-600">
                            Contact
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
