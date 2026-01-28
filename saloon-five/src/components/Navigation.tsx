"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="text-3xl font-bold text-[#008080] font-[family-name:var(--font-oswald)] tracking-wider">
                        PURE
                    </Link>

                    <div className="hidden md:flex space-x-8">
                        <Link href="/" className="text-[#333333] hover:text-[#008080] transition font-light">HOME</Link>
                        <Link href="/about" className="text-[#333333] hover:text-[#008080] transition font-light">ABOUT</Link>
                        <Link href="/services" className="text-[#333333] hover:text-[#008080] transition font-light">SERVICES</Link>
                        <Link href="/gallery" className="text-[#333333] hover:text-[#008080] transition font-light">GALLERY</Link>
                        <Link href="/testimonials" className="text-[#333333] hover:text-[#008080] transition font-light">TESTIMONIALS</Link>
                        <Link href="/contact" className="text-[#333333] hover:text-[#008080] transition font-light">CONTACT</Link>
                        <Link href="/legal" className="text-[#333333] hover:text-[#008080] transition font-light">LEGAL</Link>
                    </div>

                    <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-[#008080]">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden bg-[#F5F5F5] px-4 py-4 space-y-3 border-t border-gray-200">
                    <Link href="/" className="block text-[#333333] hover:text-[#008080] transition">HOME</Link>
                    <Link href="/about" className="block text-[#333333] hover:text-[#008080] transition">ABOUT</Link>
                    <Link href="/services" className="block text-[#333333] hover:text-[#008080] transition">SERVICES</Link>
                    <Link href="/gallery" className="block text-[#333333] hover:text-[#008080] transition">GALLERY</Link>
                    <Link href="/testimonials" className="block text-[#333333] hover:text-[#008080] transition">TESTIMONIALS</Link>
                    <Link href="/contact" className="block text-[#333333] hover:text-[#008080] transition">CONTACT</Link>
                    <Link href="/legal" className="block text-[#333333] hover:text-[#008080] transition">LEGAL</Link>
                </div>
            )}
        </nav>
    );
}
