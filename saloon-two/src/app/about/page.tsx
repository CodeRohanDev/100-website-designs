import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1562322140-8baeececf3df?w=1920&q=80"
                    alt="About us"
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#FF69B4]/80 to-[#FFB6C1]/80"></div>
                <div className="relative z-10 text-center">
                    <h1 className="text-5xl font-bold text-white mb-4">About Bloom Beauty</h1>
                    <p className="text-xl text-white">Excellence in Beauty Since 2009</p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20 bg-gradient-to-b from-[#FFF0F5] to-white">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-8 text-[#FF69B4]">Our Story</h2>
                    <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                        <p className="text-lg text-gray-700 mb-6">
                            Welcome to Bloom Beauty, where luxury meets expertise. For over 15 years, we've been providing exceptional hair and beauty services to our valued clients. What started as a small boutique salon has grown into one of the most prestigious beauty destinations in the city.
                        </p>
                        <p className="text-lg text-gray-700 mb-6">
                            Our team of highly trained professionals is dedicated to bringing out your natural beauty while ensuring you feel pampered and relaxed throughout your visit. We believe that every client deserves personalized attention and a customized approach to their beauty needs.
                        </p>
                        <p className="text-lg text-gray-700">
                            We use only premium products and the latest techniques to deliver results that exceed expectations. Your satisfaction is our top priority, and we're committed to making every visit a memorable experience.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission & Values */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-[#FF69B4]">Our Mission & Values</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-[#FFF0F5] p-8 rounded-2xl shadow-lg text-center border-2 border-[#FFB6C1]">
                            <div className="text-5xl mb-4">🎯</div>
                            <h3 className="text-2xl font-bold mb-4 text-[#FF69B4]">Our Mission</h3>
                            <p className="text-gray-700">To provide exceptional beauty services that enhance confidence and celebrate individual beauty through expert care and premium products.</p>
                        </div>
                        <div className="bg-[#FFF0F5] p-8 rounded-2xl shadow-lg text-center border-2 border-[#FFB6C1]">
                            <div className="text-5xl mb-4">💖</div>
                            <h3 className="text-2xl font-bold mb-4 text-[#FF69B4]">Excellence</h3>
                            <p className="text-gray-700">We maintain the highest standards in everything we do, from our services to our customer care, ensuring every detail is perfect.</p>
                        </div>
                        <div className="bg-[#FFF0F5] p-8 rounded-2xl shadow-lg text-center border-2 border-[#FFB6C1]">
                            <div className="text-5xl mb-4">🤝</div>
                            <h3 className="text-2xl font-bold mb-4 text-[#FF69B4]">Integrity</h3>
                            <p className="text-gray-700">We build lasting relationships through honesty, transparency, and genuine care for our clients' wellbeing and satisfaction.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20 bg-[#FFF0F5]">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-4 text-[#FF69B4]">Meet Our Expert Team</h2>
                    <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                        Our talented stylists bring decades of combined experience and a passion for beauty that shows in every service.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                        {[
                            { name: "Sarah Johnson", role: "Master Stylist & Owner", exp: "15 years experience", desc: "Specializes in color correction and balayage techniques" },
                            { name: "Michael Chen", role: "Color Specialist", exp: "12 years experience", desc: "Expert in creative coloring and hair transformations" },
                            { name: "Emma Davis", role: "Spa Director", exp: "10 years experience", desc: "Licensed esthetician specializing in anti-aging treatments" }
                        ].map((member, i) => (
                            <div key={i} className="bg-white p-6 rounded-2xl text-center shadow-lg border-2 border-[#FFB6C1]">
                                <div className="w-32 h-32 bg-gradient-to-br from-[#FF69B4] to-[#FFB6C1] rounded-full mx-auto mb-4"></div>
                                <h3 className="text-xl font-bold text-[#FF69B4] mb-2">{member.name}</h3>
                                <p className="text-gray-700 mb-1 font-semibold">{member.role}</p>
                                <p className="text-gray-500 mb-3">{member.exp}</p>
                                <p className="text-gray-600 text-sm">{member.desc}</p>
                            </div>
                        ))}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "Jessica Martinez", role: "Senior Stylist", exp: "8 years experience", desc: "Bridal styling and special occasion expert" },
                            { name: "David Thompson", role: "Nail Technician", exp: "7 years experience", desc: "Certified in gel and acrylic nail artistry" },
                            { name: "Rachel Kim", role: "Massage Therapist", exp: "9 years experience", desc: "Licensed in deep tissue and Swedish massage" }
                        ].map((member, i) => (
                            <div key={i} className="bg-white p-6 rounded-2xl text-center shadow-lg border-2 border-[#FFB6C1]">
                                <div className="w-32 h-32 bg-gradient-to-br from-[#FF69B4] to-[#FFB6C1] rounded-full mx-auto mb-4"></div>
                                <h3 className="text-xl font-bold text-[#FF69B4] mb-2">{member.name}</h3>
                                <p className="text-gray-700 mb-1 font-semibold">{member.role}</p>
                                <p className="text-gray-500 mb-3">{member.exp}</p>
                                <p className="text-gray-600 text-sm">{member.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-[#FF69B4]">Why Choose Bloom Beauty</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-[#FFF0F5] p-8 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                            <h3 className="text-2xl font-bold mb-4 text-[#FF69B4]">Premium Products</h3>
                            <p className="text-gray-700">We exclusively use top-tier professional products from leading brands like Olaplex, Redken, and Dermalogica to ensure the best results for your hair and skin.</p>
                        </div>
                        <div className="bg-[#FFF0F5] p-8 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                            <h3 className="text-2xl font-bold mb-4 text-[#FF69B4]">Continuing Education</h3>
                            <p className="text-gray-700">Our team regularly attends workshops and training sessions to stay current with the latest techniques, trends, and innovations in the beauty industry.</p>
                        </div>
                        <div className="bg-[#FFF0F5] p-8 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                            <h3 className="text-2xl font-bold mb-4 text-[#FF69B4]">Personalized Consultations</h3>
                            <p className="text-gray-700">Every service begins with a thorough consultation to understand your needs, preferences, and lifestyle to create a customized beauty plan just for you.</p>
                        </div>
                        <div className="bg-[#FFF0F5] p-8 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                            <h3 className="text-2xl font-bold mb-4 text-[#FF69B4]">Modern Atmosphere</h3>
                            <p className="text-gray-700">Relax in our fresh, contemporary environment designed to provide a peaceful escape from your busy day while you receive world-class beauty treatments.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Awards & Recognition */}
            <section className="py-20 bg-[#FFF0F5]">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-[#FF69B4]">Awards & Recognition</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
                        <div className="p-6">
                            <div className="text-5xl mb-3">🏆</div>
                            <h3 className="font-bold text-[#FF69B4] mb-2">Best Salon 2025</h3>
                            <p className="text-gray-600 text-sm">City Beauty Awards</p>
                        </div>
                        <div className="p-6">
                            <div className="text-5xl mb-3">⭐</div>
                            <h3 className="font-bold text-[#FF69B4] mb-2">5-Star Rated</h3>
                            <p className="text-gray-600 text-sm">Google Reviews</p>
                        </div>
                        <div className="p-6">
                            <div className="text-5xl mb-3">🎖️</div>
                            <h3 className="font-bold text-[#FF69B4] mb-2">Top Colorist</h3>
                            <p className="text-gray-600 text-sm">Hair Magazine 2024</p>
                        </div>
                        <div className="p-6">
                            <div className="text-5xl mb-3">💫</div>
                            <h3 className="font-bold text-[#FF69B4] mb-2">Excellence Award</h3>
                            <p className="text-gray-600 text-sm">Beauty Industry 2023</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-[#FF69B4] to-[#FFB6C1] text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-white mb-6">Experience the Bloom Difference</h2>
                    <p className="text-xl text-white mb-8">Join our family of satisfied clients and discover why we're the premier choice for beauty services</p>
                    <Link href="/contact" className="bg-white text-[#FF69B4] px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition inline-block shadow-lg">
                        Book Your Appointment
                    </Link>
                </div>
            </section>
        </div>
    );
}
