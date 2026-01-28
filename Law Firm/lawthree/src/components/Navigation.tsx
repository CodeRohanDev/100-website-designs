"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full bg-black text-white z-50 border-b-2 border-red-600">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="text-2xl font-bold">
                        <span className="text-red-600">JUSTICE</span> DEFENDERS
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8 font-semibold">
                        <Link href="/" className="hover:text-red-600 transition uppercase tracking-wide">
                            Home
                        </Link>
                        <Link href="/about" className="hover:text-red-600 transition uppercase tracking-wide">
                            About
                        </Link>
                        <Link href="/practice-areas" className="hover:text-red-600 transition uppercase tracking-wide">
                            Practice Areas
                        </Link>
                        <Link href="/attorneys" className="hover:text-red-600 transition uppercase tracking-wide">
                            Attorneys
                        </Link>
                        <Link href="/contact" className="bg-red-600 px-6 py-2 hover:bg-red-700 transition uppercase tracking-wide">
                            Contact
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
                    <div className="md:hidden pb-4 border-t border-red-600 mt-2 pt-4">
                        <Link href="/" className="block py-2 hover:text-red-600 uppercase">
                            Home
                        </Link>
                        <Link href="/about" className="block py-2 hover:text-red-600 uppercase">
                            About
                        </Link>
                        <Link href="/practice-areas" className="block py-2 hover:text-red-600 uppercase">
                            Practice Areas
                        </Link>
                        <Link href="/attorneys" className="block py-2 hover:text-red-600 uppercase">
                            Attorneys
                        </Link>
                        <Link href="/contact" className="block py-2 hover:text-red-600 uppercase">
                            Contact
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
