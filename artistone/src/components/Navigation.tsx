"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full bg-black/95 backdrop-blur-sm z-50 border-b border-orange-500/20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="text-2xl font-bold text-orange-500">
                        ARTIST<span className="text-white">ONE</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8">
                        <Link href="/" className="text-gray-300 hover:text-orange-500 transition">Home</Link>
                        <Link href="/portfolio" className="text-gray-300 hover:text-orange-500 transition">Portfolio</Link>
                        <Link href="/about" className="text-gray-300 hover:text-orange-500 transition">About</Link>
                        <Link href="/services" className="text-gray-300 hover:text-orange-500 transition">Services</Link>
                        <Link href="/contact" className="text-gray-300 hover:text-orange-500 transition">Contact</Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden text-white"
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
                        <Link href="/" className="block py-2 text-gray-300 hover:text-orange-500">Home</Link>
                        <Link href="/portfolio" className="block py-2 text-gray-300 hover:text-orange-500">Portfolio</Link>
                        <Link href="/about" className="block py-2 text-gray-300 hover:text-orange-500">About</Link>
                        <Link href="/services" className="block py-2 text-gray-300 hover:text-orange-500">Services</Link>
                        <Link href="/contact" className="block py-2 text-gray-300 hover:text-orange-500">Contact</Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
