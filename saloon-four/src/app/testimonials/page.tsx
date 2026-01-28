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
                    <h1 className="text-5xl font-bold text-[#8A2BE2] mb-4">Client Testimonials</h1>
                    <p className="text-xl text-[#E6E6FA]">Hear What Our Clients Say</p>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-[#001F3F]">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-5xl font-bold text-[#8A2BE2] mb-2">5,000+</div>
                            <p className="text-[#E6E6FA]">Happy Clients</p>
                        </div>
                        <div>
                            <div className="text-5xl font-bold text-[#8A2BE2] mb-2">4.9</div>
                            <p className="text-[#E6E6FA]">Average Rating</p>
                        </div>
                        <div>
                            <div className="text-5xl font-bold text-[#8A2BE2] mb-2">98%</div>
                            <p className="text-[#E6E6FA]">Satisfaction Rate</p>
                        </div>
                        <div>
                            <div className="text-5xl font-bold text-[#8A2BE2] mb-2">15+</div>
                            <p className="text-[#E6E6FA]">Years Experience</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Grid */}
            <section className="py-20 bg-[#E6E6FA]">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-[#6A0DAD]">What Our Clients Say</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { name: "Emily Rodriguez", service: "Balayage & Cut", date: "January 2026", text: "Absolutely amazing experience! The team at Vivid Salon transformed my hair beyond my expectations. The bold colors they use are incredible!" },
                            { name: "James Wilson", service: "Men's Grooming", date: "December 2025", text: "Best salon I've ever been to. Professional, friendly, and they really know what they're doing. I always leave looking and feeling great." },
                            { name: "Sarah Thompson", service: "Spa Package", date: "December 2025", text: "The spa day package was pure bliss! Every treatment was exceptional, and the vibrant atmosphere made it so fun. Worth every penny!" },
                            { name: "Michael Chang", service: "Color Correction", date: "November 2025", text: "They fixed a color disaster from another salon. I'm so grateful for their expertise and patience. My hair looks incredible now!" },
                            { name: "Lisa Anderson", service: "Bridal Package", date: "October 2025", text: "My wedding day hair and makeup were absolutely perfect! The team made me feel like a princess. Thank you for making my special day even more beautiful!" },
                            { name: "David Martinez", service: "Haircut & Styling", date: "October 2025", text: "Consistent quality every single time. I've been coming here for 3 years and never been disappointed. Highly recommend!" },
                            { name: "Jennifer Lee", service: "Facial Treatment", date: "September 2025", text: "The facial was incredible! My skin has never looked better. The esthetician was knowledgeable and gentle." },
                            { name: "Robert Taylor", service: "Full Service", date: "September 2025", text: "From the moment I walked in, I felt welcomed. The attention to detail and customer service is outstanding. This is my go-to salon now!" },
                            { name: "Amanda White", service: "Highlights & Treatment", date: "August 2025", text: "I love how they take the time to understand exactly what you want. My highlights are perfect and my hair feels so healthy!" },
                            { name: "Christopher Brown", service: "Beard Trim & Styling", date: "August 2025", text: "Finally found a place that knows how to properly groom a beard! Professional service and great atmosphere." },
                            { name: "Michelle Garcia", service: "Keratin Treatment", date: "July 2025", text: "The keratin treatment has changed my life! My frizzy hair is now smooth and manageable. Thank you so much!" },
                            { name: "Daniel Kim", service: "Hair Transformation", date: "July 2025", text: "Went in for a complete change and they delivered perfectly. The consultation was thorough and the results exceeded my expectations!" }
                        ].map((testimonial, i) => (
                            <div key={i} className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-[#8A2BE2]">
                                <div className="flex items-center mb-4">
                                    <div className="w-12 h-12 bg-[#8A2BE2] rounded-full mr-4"></div>
                                    <div>
                                        <h3 className="font-bold text-[#6A0DAD]">{testimonial.name}</h3>
                                        <p className="text-sm text-gray-500">{testimonial.date}</p>
                                    </div>
                                </div>
                                <div className="text-[#8A2BE2] mb-2">★★★★★</div>
                                <p className="text-gray-700 mb-2">{testimonial.text}</p>
                                <p className="text-sm text-gray-500 italic">Service: {testimonial.service}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Video Testimonials */}
            <section className="py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-[#6A0DAD]">Video Testimonials</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="aspect-video bg-[#E6E6FA] rounded-lg flex items-center justify-center">
                                <div className="text-center">
                                    <div className="text-6xl text-[#8A2BE2] mb-4">▶</div>
                                    <p className="text-gray-600">Video Testimonial {i}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Review Platforms */}
            <section className="py-20 bg-[#E6E6FA]">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-[#6A0DAD]">Find Us On</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div className="bg-white p-6 rounded-lg shadow-lg">
                            <div className="text-4xl mb-3">G</div>
                            <h3 className="font-bold text-[#6A0DAD] mb-2">Google</h3>
                            <div className="text-[#8A2BE2]">★★★★★</div>
                            <p className="text-sm text-gray-600">4.9/5.0</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-lg">
                            <div className="text-4xl mb-3">Y</div>
                            <h3 className="font-bold text-[#6A0DAD] mb-2">Yelp</h3>
                            <div className="text-[#8A2BE2]">★★★★★</div>
                            <p className="text-sm text-gray-600">4.8/5.0</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-lg">
                            <div className="text-4xl mb-3">f</div>
                            <h3 className="font-bold text-[#6A0DAD] mb-2">Facebook</h3>
                            <div className="text-[#8A2BE2]">★★★★★</div>
                            <p className="text-sm text-gray-600">4.9/5.0</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-lg">
                            <div className="text-4xl mb-3">📷</div>
                            <h3 className="font-bold text-[#6A0DAD] mb-2">Instagram</h3>
                            <div className="text-[#8A2BE2]">★★★★★</div>
                            <p className="text-sm text-gray-600">10k+ followers</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-[#001F3F] to-[#6A0DAD] text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-white mb-6">Ready to Experience It Yourself?</h2>
                    <p className="text-xl text-[#E6E6FA] mb-8">Join thousands of satisfied clients and book your appointment today</p>
                    <Link href="/contact" className="bg-[#8A2BE2] text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-[#6A0DAD] transition inline-block">
                        Book Now
                    </Link>
                </div>
            </section>
        </div>
    );
}
