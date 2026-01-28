"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    <Link href="/" className="text-3xl font-bold text-[#FF69B4] font-[family-name:var(--font-poppins)]">
                        Bloom Beauty
                    </Link>

                    <div className="hidden md:flex space-x-8">
                        <Link href="/" className="text-gray-700 hover:text-[#FF69B4] transition font-medium">Home</Link>
                        <Link href="/about" className="text-gray-700 hover:text-[#FF69B4] transition font-medium">About</Link>
                        <Link href="/services" className="text-gray-700 hover:text-[#FF69B4] transition font-medium">Services</Link>
                        <Link href="/gallery" className="text-gray-700 hover:text-[#FF69B4] transition font-medium">Gallery</Link>
                        <Link href="/testimonials" className="text-gray-700 hover:text-[#FF69B4] transition font-medium">Testimonials</Link>
                        <Link href="/contact" className="text-gray-700 hover:text-[#FF69B4] transition font-medium">Contact</Link>
                        <Link href="/legal" className="text-gray-700 hover:text-[#FF69B4] transition font-medium">Legal</Link>
                    </div>

                    <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-[#FF69B4]">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden bg-[#FFF0F5] px-4 py-4 space-y-3">
                    <Link href="/" className="block text-gray-700 hover:text-[#FF69B4] transition">Home</Link>
                    <Link href="/about" className="block text-gray-700 hover:text-[#FF69B4] transition">About</Link>
                    <Link href="/services" className="block text-gray-700 hover:text-[#FF69B4] transition">Services</Link>
                    <Link href="/gallery" className="block text-gray-700 hover:text-[#FF69B4] transition">Gallery</Link>
                    <Link href="/testimonials" className="block text-gray-700 hover:text-[#FF69B4] transition">Testimonials</Link>
                    <Link href="/contact" className="block text-gray-700 hover:text-[#FF69B4] transition">Contact</Link>
                    <Link href="/legal" className="block text-gray-700 hover:text-[#FF69B4] transition">Legal</Link>
                </div>
            )}
        </nav>
    );
}
