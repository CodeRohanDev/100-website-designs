"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full bg-white/95 backdrop-blur-sm shadow-md z-50 border-b border-amber-200">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="text-3xl font-bold text-amber-600">
                        THE GRAND MERIDIAN
                    </Link>

                    <div className="hidden md:flex space-x-8 font-semibold text-sm">
                        <Link href="/" className="text-gray-700 hover:text-amber-600 transition">HOME</Link>
                        <Link href="/rooms" className="text-gray-700 hover:text-amber-600 transition">ROOMS & SUITES</Link>
                        <Link href="/dining" className="text-gray-700 hover:text-amber-600 transition">DINING</Link>
                        <Link href="/amenities" className="text-gray-700 hover:text-amber-600 transition">AMENITIES</Link>
                        <Link href="/contact" className="bg-amber-600 text-white px-6 py-2 hover:bg-amber-700 transition">BOOK NOW</Link>
                    </div>

                    <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
                        </svg>
                    </button>
                </div>

                {isOpen && (
                    <div className="md:hidden pb-4 border-t border-amber-200 mt-2 pt-4">
                        <Link href="/" className="block py-2 text-gray-700 hover:text-amber-600">HOME</Link>
                        <Link href="/rooms" className="block py-2 text-gray-700 hover:text-amber-600">ROOMS & SUITES</Link>
                        <Link href="/dining" className="block py-2 text-gray-700 hover:text-amber-600">DINING</Link>
                        <Link href="/amenities" className="block py-2 text-gray-700 hover:text-amber-600">AMENITIES</Link>
                        <Link href="/contact" className="block py-2 text-gray-700 hover:text-amber-600">BOOK NOW</Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
