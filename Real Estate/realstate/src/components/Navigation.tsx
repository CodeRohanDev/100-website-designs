"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full bg-slate-900 shadow-lg z-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="text-2xl font-bold text-amber-500">
                        🏛️ Prime Properties
                    </Link>
                    <div className="hidden md:flex space-x-8">
                        <Link href="/" className="text-white hover:text-amber-500 transition">Home</Link>
                        <Link href="/properties" className="text-white hover:text-amber-500 transition">Properties</Link>
                        <Link href="/about" className="text-white hover:text-amber-500 transition">About</Link>
                        <Link href="/contact" className="text-white hover:text-amber-500 transition">Contact</Link>
                    </div>
                    <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
                        </svg>
                    </button>
                </div>
                {isOpen && (
                    <div className="md:hidden pb-4">
                        <Link href="/" className="block py-2 text-white hover:text-amber-500">Home</Link>
                        <Link href="/properties" className="block py-2 text-white hover:text-amber-500">Properties</Link>
                        <Link href="/about" className="block py-2 text-white hover:text-amber-500">About</Link>
                        <Link href="/contact" className="block py-2 text-white hover:text-amber-500">Contact</Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
