"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full bg-neutral-50/95 backdrop-blur-sm border-b border-rose-900/10 z-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="text-2xl font-serif text-rose-900 italic">
                        Refined Moments
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-10">
                        <Link href="/" className="text-neutral-700 hover:text-rose-900 transition">
                            Home
                        </Link>
                        <Link href="/portfolio" className="text-neutral-700 hover:text-rose-900 transition">
                            Portfolio
                        </Link>
                        <Link href="/about" className="text-neutral-700 hover:text-rose-900 transition">
                            About
                        </Link>
                        <Link href="/services" className="text-neutral-700 hover:text-rose-900 transition">
                            Services
                        </Link>
                        <Link href="/contact" className="text-neutral-700 hover:text-rose-900 transition">
                            Contact
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-neutral-700"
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
                    <div className="md:hidden pb-4 border-t border-rose-900/10 mt-2 pt-4">
                        <Link href="/" className="block py-2 text-neutral-700 hover:text-rose-900">
                            Home
                        </Link>
                        <Link href="/portfolio" className="block py-2 text-neutral-700 hover:text-rose-900">
                            Portfolio
                        </Link>
                        <Link href="/about" className="block py-2 text-neutral-700 hover:text-rose-900">
                            About
                        </Link>
                        <Link href="/services" className="block py-2 text-neutral-700 hover:text-rose-900">
                            Services
                        </Link>
                        <Link href="/contact" className="block py-2 text-neutral-700 hover:text-rose-900">
                            Contact
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
