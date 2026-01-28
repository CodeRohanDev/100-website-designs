"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 shadow-lg z-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="text-3xl font-black text-white">
                        COLORWAVE
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8">
                        <Link href="/" className="text-white font-bold hover:text-yellow-300 transition">
                            HOME
                        </Link>
                        <Link href="/portfolio" className="text-white font-bold hover:text-yellow-300 transition">
                            PORTFOLIO
                        </Link>
                        <Link href="/about" className="text-white font-bold hover:text-yellow-300 transition">
                            ABOUT
                        </Link>
                        <Link href="/services" className="text-white font-bold hover:text-yellow-300 transition">
                            SERVICES
                        </Link>
                        <Link href="/contact" className="text-white font-bold hover:text-yellow-300 transition">
                            CONTACT
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-white"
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
                        <Link href="/" className="block py-2 text-white font-bold hover:text-yellow-300">
                            HOME
                        </Link>
                        <Link href="/portfolio" className="block py-2 text-white font-bold hover:text-yellow-300">
                            PORTFOLIO
                        </Link>
                        <Link href="/about" className="block py-2 text-white font-bold hover:text-yellow-300">
                            ABOUT
                        </Link>
                        <Link href="/services" className="block py-2 text-white font-bold hover:text-yellow-300">
                            SERVICES
                        </Link>
                        <Link href="/contact" className="block py-2 text-white font-bold hover:text-yellow-300">
                            CONTACT
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
