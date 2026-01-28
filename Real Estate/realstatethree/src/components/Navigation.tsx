"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="fixed w-full bg-gray-900 border-b-2 border-emerald-500 shadow-lg z-50">
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="text-2xl font-bold text-emerald-500">
                        📊 Capital Investments
                    </Link>
                    <div className="hidden md:flex space-x-8">
                        <Link href="/" className="text-gray-300 hover:text-emerald-500 transition font-semibold">Home</Link>
                        <Link href="/properties" className="text-gray-300 hover:text-emerald-500 transition font-semibold">Properties</Link>
                        <Link href="/about" className="text-gray-300 hover:text-emerald-500 transition font-semibold">About</Link>
                        <Link href="/contact" className="text-gray-300 hover:text-emerald-500 transition font-semibold">Contact</Link>
                    </div>
                    <button className="md:hidden text-gray-300" onClick={() => setIsOpen(!isOpen)}>
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
                        </svg>
                    </button>
                </div>
                {isOpen && (
                    <div className="md:hidden pb-4">
                        <Link href="/" className="block py-2 text-gray-300 hover:text-emerald-500">Home</Link>
                        <Link href="/properties" className="block py-2 text-gray-300 hover:text-emerald-500">Properties</Link>
                        <Link href="/about" className="block py-2 text-gray-300 hover:text-emerald-500">About</Link>
                        <Link href="/contact" className="block py-2 text-gray-300 hover:text-emerald-500">Contact</Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
