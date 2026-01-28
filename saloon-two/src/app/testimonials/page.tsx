import Image from "next/image";
import Link from "next/link";

export default function Testimonials() {
    const testimonials = [
        {
            name: "Jennifer Smith",
            service: "Hair Color & Cut",
            text: "Absolutely amazing experience! The staff is professional and the results exceeded my expectations. I've never felt more beautiful! Sarah really understood what I wanted and delivered perfectly.",
            rating: 5,
            date: "January 2026"
        },
        {
            name: "Robert Williams",
            service: "Men's Haircut",
            text: "Best salon in town! The attention to detail and customer service is unmatched. Highly recommend to anyone looking for quality. Michael is a true professional.",
            rating: 5,
            date: "December 2025"
        },
        {
            name: "Lisa Anderson",
            service: "Spa Package",
            text: "I've been coming here for years and they never disappoint. The atmosphere is luxurious and relaxing. Worth every penny! The spa treatments are absolutely divine.",
            rating: 5,
            date: "January 2026"
        },
        {
            name: "David Martinez",
            service: "Balayage",
            text: "Professional, friendly, and skilled. They really know what they're doing. My haircut was perfect! The color came out exactly as I envisioned.",
            rating: 5,
            date: "November 2025"
        },
        {
            name: "Amanda Taylor",
            service: "Facial Treatment",
            text: "The spa services are incredible! I left feeling completely rejuvenated. Can't wait for my next appointment. Emma's facials are the best I've ever had.",
            rating: 5,
            date: "December 2025"
        },
        {
            name: "James Brown",
            service: "Full Service",
            text: "Top-notch service from start to finish. The team made me feel welcome and comfortable throughout my visit. Will definitely be returning!",
            rating: 5,
            date: "January 2026"
        },
        {
            name: "Michelle Garcia",
            service: "Bridal Package",
            text: "They made my wedding day perfect! The trial session was thorough and the actual day styling was flawless. All my bridesmaids looked stunning too!",
            rating: 5,
            date: "October 2025"
        },
        {
            name: "Christopher Lee",
            service: "Keratin Treatment",
            text: "My hair has never been this smooth and manageable. The keratin treatment was worth every penny. The results lasted for months!",
            rating: 5,
            date: "September 2025"
        },
        {
            name: "Patricia White",
            service: "Gel Manicure",
            text: "David does the most amazing nail art! My gel manicure lasted three weeks without chipping. The attention to detail is impressive.",
            rating: 5,
            date: "January 2026"
        },
        {
            name: "Daniel Harris",
            service: "Deep Tissue Massage",
            text: "Rachel's massage therapy is therapeutic magic! I came in with terrible back pain and left feeling like a new person. Highly skilled therapist.",
            rating: 5,
            date: "December 2025"
        },
        {
            name: "Karen Martinez",
            service: "Hair Extensions",
            text: "The extensions look so natural! No one can tell they're not my real hair. The application was comfortable and the results are stunning.",
            rating: 5,
            date: "November 2025"
        },
        {
            name: "Steven Clark",
            service: "Hot Stone Massage",
            text: "Most relaxing experience ever! The hot stone massage melted away all my stress. The ambiance and service were both exceptional.",
            rating: 5,
            date: "January 2026"
        }
    ];

    const stats = [
        { number: "15+", label: "Years in Business" },
        { number: "10,000+", label: "Happy Clients" },
        { number: "4.9", label: "Average Rating" },
        { number: "98%", label: "Client Retention" }
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1562322140-8baeececf3df?w=1920&q=80"
                    alt="Client testimonials"
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#FF69B4]/80 to-[#FFB6C1]/80"></div>
                <div className="relative z-10 text-center">
                    <h1 className="text-5xl font-bold text-white mb-4">Client Testimonials</h1>
                    <p className="text-xl text-white">Hear what our clients have to say</p>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-white">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {stats.map((stat, i) => (
                            <div key={i}>
                                <div className="text-4xl font-bold text-[#FF69B4] mb-2">{stat.number}</div>
                                <div className="text-gray-600">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Grid */}
            <section className="py-20 bg-gradient-to-b from-[#FFF0F5] to-white">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-4 text-[#FF69B4]">What Our Clients Say</h2>
                    <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                        Don't just take our word for it - read reviews from our satisfied clients who have experienced the Bloom difference.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {testimonials.map((testimonial, i) => (
                            <div key={i} className="bg-white p-8 rounded-2xl shadow-lg border-2 border-[#FFB6C1] hover:shadow-xl transition">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex">
                                        {[...Array(testimonial.rating)].map((_, j) => (
                                            <span key={j} className="text-[#FF69B4] text-2xl">★</span>
                                        ))}
                                    </div>
                                    <span className="text-sm text-gray-500">{testimonial.date}</span>
                                </div>
                                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                                <div className="border-t border-[#FFB6C1] pt-4">
                                    <p className="font-bold text-[#FF69B4]">{testimonial.name}</p>
                                    <p className="text-sm text-gray-600">{testimonial.service}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Video Testimonials */}
            <section className="py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-[#FF69B4]">Video Testimonials</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="aspect-video bg-gradient-to-br from-[#FF69B4] to-[#FFB6C1] rounded-2xl shadow-lg flex items-center justify-center">
                                <div className="text-center text-white">
                                    <div className="text-6xl mb-4">▶</div>
                                    <p className="font-bold">Video Testimonial {i}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Review Platforms */}
            <section className="py-20 bg-[#FFF0F5]">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-[#FF69B4]">Find Us On</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                            <div className="text-4xl mb-3">⭐</div>
                            <h3 className="font-bold mb-2">Google</h3>
                            <p className="text-2xl font-bold text-[#FF69B4]">4.9/5</p>
                            <p className="text-sm text-gray-600">250+ reviews</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                            <div className="text-4xl mb-3">📱</div>
                            <h3 className="font-bold mb-2">Yelp</h3>
                            <p className="text-2xl font-bold text-[#FF69B4]">4.8/5</p>
                            <p className="text-sm text-gray-600">180+ reviews</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                            <div className="text-4xl mb-3">👍</div>
                            <h3 className="font-bold mb-2">Facebook</h3>
                            <p className="text-2xl font-bold text-[#FF69B4]">4.9/5</p>
                            <p className="text-sm text-gray-600">320+ reviews</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                            <div className="text-4xl mb-3">💬</div>
                            <h3 className="font-bold mb-2">Instagram</h3>
                            <p className="text-2xl font-bold text-[#FF69B4]">15K</p>
                            <p className="text-sm text-gray-600">Followers</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-[#FF69B4] to-[#FFB6C1] text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-white mb-6">Ready to Experience It Yourself?</h2>
                    <p className="text-xl text-white mb-8">Join thousands of satisfied clients and book your appointment today</p>
                    <Link href="/contact" className="bg-white text-[#FF69B4] px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition inline-block shadow-lg">
                        Book Your Appointment
                    </Link>
                </div>
            </section>
        </div>
    );
}
