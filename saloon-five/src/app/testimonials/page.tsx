import Link from "next/link";
import Image from "next/image";

export default function Testimonials() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&q=80"
                    alt="Testimonials"
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-black/60"></div>
                <div className="relative z-10 text-center">
                    <h1 className="text-5xl font-bold text-[#008080] mb-4 tracking-wider">CLIENT TESTIMONIALS</h1>
                    <p className="text-xl text-white font-light">HEAR WHAT OUR CLIENTS SAY</p>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-[#333333]">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-5xl font-bold text-[#008080] mb-2">5,000+</div>
                            <p className="text-white font-light">HAPPY CLIENTS</p>
                        </div>
                        <div>
                            <div className="text-5xl font-bold text-[#008080] mb-2">4.9</div>
                            <p className="text-white font-light">AVERAGE RATING</p>
                        </div>
                        <div>
                            <div className="text-5xl font-bold text-[#008080] mb-2">98%</div>
                            <p className="text-white font-light">SATISFACTION RATE</p>
                        </div>
                        <div>
                            <div className="text-5xl font-bold text-[#008080] mb-2">15+</div>
                            <p className="text-white font-light">YEARS EXPERIENCE</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Grid */}
            <section className="py-20 bg-[#F5F5F5]">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-[#333333] tracking-wider">WHAT OUR CLIENTS SAY</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { name: "EMILY RODRIGUEZ", service: "Balayage & Cut", date: "January 2026", text: "Absolutely amazing experience! The team at Pure Salon transformed my hair beyond my expectations. The clean, professional approach is refreshing." },
                            { name: "JAMES WILSON", service: "Men's Grooming", date: "December 2025", text: "Best salon I've ever been to. Professional, friendly, and they really know what they're doing. I always leave looking and feeling great." },
                            { name: "SARAH THOMPSON", service: "Spa Package", date: "December 2025", text: "The spa day package was pure bliss! Every treatment was exceptional, and the minimalist atmosphere made it so relaxing. Worth every penny!" },
                            { name: "MICHAEL CHANG", service: "Color Correction", date: "November 2025", text: "They fixed a color disaster from another salon. I'm so grateful for their expertise and patience. My hair looks incredible now!" },
                            { name: "LISA ANDERSON", service: "Bridal Package", date: "October 2025", text: "My wedding day hair and makeup were absolutely perfect! The team made me feel like a princess. Thank you for making my special day even more beautiful!" },
                            { name: "DAVID MARTINEZ", service: "Haircut & Styling", date: "October 2025", text: "Consistent quality every single time. I've been coming here for 3 years and never been disappointed. Highly recommend!" },
                            { name: "JENNIFER LEE", service: "Facial Treatment", date: "September 2025", text: "The facial was incredible! My skin has never looked better. The esthetician was knowledgeable and gentle." },
                            { name: "ROBERT TAYLOR", service: "Full Service", date: "September 2025", text: "From the moment I walked in, I felt welcomed. The attention to detail and customer service is outstanding. This is my go-to salon now!" },
                            { name: "AMANDA WHITE", service: "Highlights & Treatment", date: "August 2025", text: "I love how they take the time to understand exactly what you want. My highlights are perfect and my hair feels so healthy!" },
                            { name: "CHRISTOPHER BROWN", service: "Beard Trim & Styling", date: "August 2025", text: "Finally found a place that knows how to properly groom a beard! Professional service and great atmosphere." },
                            { name: "MICHELLE GARCIA", service: "Keratin Treatment", date: "July 2025", text: "The keratin treatment has changed my life! My frizzy hair is now smooth and manageable. Thank you so much!" },
                            { name: "DANIEL KIM", service: "Hair Transformation", date: "July 2025", text: "Went in for a complete change and they delivered perfectly. The consultation was thorough and the results exceeded my expectations!" }
                        ].map((testimonial, i) => (
                            <div key={i} className="bg-white p-6 shadow-lg border-l-4 border-[#008080]">
                                <div className="flex items-center mb-4">
                                    <div className="w-12 h-12 bg-[#008080] mr-4"></div>
                                    <div>
                                        <h3 className="font-bold text-[#333333] tracking-wider">{testimonial.name}</h3>
                                        <p className="text-sm text-gray-500 font-light">{testimonial.date}</p>
                                    </div>
                                </div>
                                <div className="text-[#008080] mb-2">★★★★★</div>
                                <p className="text-gray-700 mb-2 font-light">{testimonial.text}</p>
                                <p className="text-sm text-gray-500 italic font-light">Service: {testimonial.service}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Video Testimonials */}
            <section className="py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-[#333333] tracking-wider">VIDEO TESTIMONIALS</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="aspect-video bg-[#F5F5F5] flex items-center justify-center border border-gray-200">
                                <div className="text-center">
                                    <div className="text-6xl text-[#008080] mb-4">▶</div>
                                    <p className="text-gray-600 font-light">VIDEO TESTIMONIAL {i}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Review Platforms */}
            <section className="py-20 bg-[#F5F5F5]">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-[#333333] tracking-wider">FIND US ON</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div className="bg-white p-6 shadow-lg border border-gray-200">
                            <div className="text-4xl mb-3">G</div>
                            <h3 className="font-bold text-[#333333] mb-2 tracking-wider">GOOGLE</h3>
                            <div className="text-[#008080]">★★★★★</div>
                            <p className="text-sm text-gray-600 font-light">4.9/5.0</p>
                        </div>
                        <div className="bg-white p-6 shadow-lg border border-gray-200">
                            <div className="text-4xl mb-3">Y</div>
                            <h3 className="font-bold text-[#333333] mb-2 tracking-wider">YELP</h3>
                            <div className="text-[#008080]">★★★★★</div>
                            <p className="text-sm text-gray-600 font-light">4.8/5.0</p>
                        </div>
                        <div className="bg-white p-6 shadow-lg border border-gray-200">
                            <div className="text-4xl mb-3">f</div>
                            <h3 className="font-bold text-[#333333] mb-2 tracking-wider">FACEBOOK</h3>
                            <div className="text-[#008080]">★★★★★</div>
                            <p className="text-sm text-gray-600 font-light">4.9/5.0</p>
                        </div>
                        <div className="bg-white p-6 shadow-lg border border-gray-200">
                            <div className="text-4xl mb-3">📷</div>
                            <h3 className="font-bold text-[#333333] mb-2 tracking-wider">INSTAGRAM</h3>
                            <div className="text-[#008080]">★★★★★</div>
                            <p className="text-sm text-gray-600 font-light">10k+ followers</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-[#333333] text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-white mb-6 tracking-wider">READY TO EXPERIENCE IT YOURSELF?</h2>
                    <p className="text-xl text-gray-400 mb-8 font-light">Join thousands of satisfied clients and book your appointment today</p>
                    <Link href="/contact" className="bg-[#008080] text-white px-8 py-4 text-lg font-bold hover:bg-[#006666] transition inline-block">
                        BOOK NOW
                    </Link>
                </div>
            </section>
        </div>
    );
}
