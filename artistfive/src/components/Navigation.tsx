"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full bg-black border-b-2 border-cyan-500 shadow-lg shadow-cyan-500/50 z-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="text-3xl font-bold text-cyan-400 tracking-wider">
                        CYBER<span className="text-pink-500">ART</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8">
                        <Link href="/" className="text-cyan-400 font-bold hover:text-pink-500 transition uppercase tracking-wide">
                            Home
                        </Link>
                        <Link href="/portfolio" className="text-cyan-400 font-bold hover:text-pink-500 transition uppercase tracking-wide">
                            Portfolio
                        </Link>
                        <Link href="/about" className="text-cyan-400 font-bold hover:text-pink-500 transition uppercase tracking-wide">
                            About
                        </Link>
                        <Link href="/services" className="text-cyan-400 font-bold hover:text-pink-500 transition uppercase tracking-wide">
                            Services
                        </Link>
                        <Link href="/contact" className="text-cyan-400 font-bold hover:text-pink-500 transition uppercase tracking-wide">
                            Contact
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-cyan-400"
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
                        <Link href="/" className="block py-2 text-cyan-400 font-bold hover:text-pink-500 uppercase">
                            Home
                        </Link>
                        <Link href="/portfolio" className="block py-2 text-cyan-400 font-bold hover:text-pink-500 uppercase">
                            Portfolio
                        </Link>
                        <Link href="/about" className="block py-2 text-cyan-400 font-bold hover:text-pink-500 uppercase">
                            About
                        </Link>
                        <Link href="/services" className="block py-2 text-cyan-400 font-bold hover:text-pink-500 uppercase">
                            Services
                        </Link>
                        <Link href="/contact" className="block py-2 text-cyan-400 font-bold hover:text-pink-500 uppercase">
                            Contact
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
