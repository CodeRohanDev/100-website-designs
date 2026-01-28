"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full bg-white shadow-lg z-50 border-b-4 border-red-600">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="text-2xl font-black">
                        <span className="text-blue-800">VICTORY</span>
                        <span className="text-red-600"> LEGAL</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8 font-bold text-sm">
                        <Link href="/" className="text-gray-700 hover:text-blue-800 transition">
                            HOME
                        </Link>
                        <Link href="/about" className="text-gray-700 hover:text-blue-800 transition">
                            ABOUT
                        </Link>
                        <Link href="/practice-areas" className="text-gray-700 hover:text-blue-800 transition">
                            CASE TYPES
                        </Link>
                        <Link href="/attorneys" className="text-gray-700 hover:text-blue-800 transition">
                            ATTORNEYS
                        </Link>
                        <Link href="/contact" className="bg-red-600 text-white px-6 py-2 hover:bg-red-700 transition">
                            FREE CONSULTATION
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
                    <div className="md:hidden pb-4 border-t border-red-200 mt-2 pt-4">
                        <Link href="/" className="block py-2 text-gray-700 hover:text-blue-800 font-bold">
                            HOME
                        </Link>
                        <Link href="/about" className="block py-2 text-gray-700 hover:text-blue-800 font-bold">
                            ABOUT
                        </Link>
                        <Link href="/practice-areas" className="block py-2 text-gray-700 hover:text-blue-800 font-bold">
                            CASE TYPES
                        </Link>
                        <Link href="/attorneys" className="block py-2 text-gray-700 hover:text-blue-800 font-bold">
                            ATTORNEYS
                        </Link>
                        <Link href="/contact" className="block py-2 text-gray-700 hover:text-blue-800 font-bold">
                            FREE CONSULTATION
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
