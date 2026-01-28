"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full bg-red-950/95 backdrop-blur-sm shadow-lg z-50 border-b-2 border-amber-500">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="text-2xl font-bold text-white">
                        <span className="text-amber-400">THE HERITAGE</span>
                        <span className="text-white"> MANOR</span>
                    </Link>

                    <div className="hidden md:flex space-x-8 font-semibold text-white">
                        <Link href="/" className="hover:text-amber-400 transition">Home</Link>
                        <Link href="/rooms" className="hover:text-amber-400 transition">Rooms</Link>
                        <Link href="/dining" className="hover:text-amber-400 transition">Dining</Link>
                        <Link href="/amenities" className="hover:text-amber-400 transition">Amenities</Link>
                        <Link href="/contact" className="bg-amber-500 text-red-950 px-6 py-2 rounded hover:bg-amber-400 transition font-bold">Reserve</Link>
                    </div>

                    <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
                        </svg>
                    </button>
                </div>

                {isOpen && (
                    <div className="md:hidden pb-4 border-t border-red-900 mt-2 pt-4 text-white">
                        <Link href="/" className="block py-2 hover:text-amber-400">Home</Link>
                        <Link href="/rooms" className="block py-2 hover:text-amber-400">Rooms</Link>
                        <Link href="/dining" className="block py-2 hover:text-amber-400">Dining</Link>
                        <Link href="/amenities" className="block py-2 hover:text-amber-400">Amenities</Link>
                        <Link href="/contact" className="block py-2 hover:text-amber-400">Reserve</Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
