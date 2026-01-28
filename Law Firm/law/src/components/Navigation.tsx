"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full bg-slate-900 text-white z-50 border-b border-amber-600">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="text-2xl font-bold text-amber-500">
                        Sterling & Associates
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8">
                        <Link href="/" className="hover:text-amber-500 transition">
                            Home
                        </Link>
                        <Link href="/about" className="hover:text-amber-500 transition">
                            About
                        </Link>
                        <Link href="/practice-areas" className="hover:text-amber-500 transition">
                            Practice Areas
                        </Link>
                        <Link href="/attorneys" className="hover:text-amber-500 transition">
                            Attorneys
                        </Link>
                        <Link href="/contact" className="hover:text-amber-500 transition">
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
                    <div className="md:hidden pb-4 border-t border-amber-600 mt-2 pt-4">
                        <Link href="/" className="block py-2 hover:text-amber-500">
                            Home
                        </Link>
                        <Link href="/about" className="block py-2 hover:text-amber-500">
                            About
                        </Link>
                        <Link href="/practice-areas" className="block py-2 hover:text-amber-500">
                            Practice Areas
                        </Link>
                        <Link href="/attorneys" className="block py-2 hover:text-amber-500">
                            Attorneys
                        </Link>
                        <Link href="/contact" className="block py-2 hover:text-amber-500">
                            Contact
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
