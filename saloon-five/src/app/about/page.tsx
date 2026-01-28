import Image from "next/image";
import Link from "next/link";

export default function About() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&q=80"
                    alt="About us"
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-black/60"></div>
                <div className="relative z-10 text-center">
                    <h1 className="text-5xl font-bold text-[#008080] mb-4 tracking-wider">ABOUT PURE SALON</h1>
                    <p className="text-xl text-white font-light">EXCELLENCE IN BEAUTY SINCE 2009</p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20 bg-gradient-to-b from-[#F5F5F5] to-white">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-8 text-[#333333] tracking-wider">OUR STORY</h2>
                    <div className="bg-white p-8 shadow-lg border-l-4 border-[#008080]">
                        <p className="text-lg text-gray-700 mb-6 font-light">
                            Welcome to Pure Salon, where luxury meets expertise. For over 15 years, we've been providing exceptional hair and beauty services to our valued clients. What started as a small boutique salon has grown into one of the most prestigious beauty destinations in the city.
                        </p>
                        <p className="text-lg text-gray-700 mb-6 font-light">
                            Our team of highly trained professionals is dedicated to bringing out your natural beauty while ensuring you feel pampered and relaxed throughout your visit. We believe that every client deserves personalized attention and a customized approach to their beauty needs.
                        </p>
                        <p className="text-lg text-gray-700 font-light">
                            We use only premium products and the latest techniques to deliver results that exceed expectations. Your satisfaction is our top priority, and we're committed to making every visit a memorable experience.
                        </p>
                    </div>
                </div>
            </section>

            {/* Mission & Values */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-[#333333] tracking-wider">OUR MISSION & VALUES</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-[#F5F5F5] p-8 shadow-lg text-center border border-gray-200">
                            <div className="text-5xl mb-4">🎯</div>
                            <h3 className="text-2xl font-bold mb-4 text-[#008080] tracking-wider">OUR MISSION</h3>
                            <p className="text-gray-700 font-light">To provide exceptional beauty services that enhance confidence and celebrate individual beauty through expert care and premium products.</p>
                        </div>
                        <div className="bg-[#F5F5F5] p-8 shadow-lg text-center border border-gray-200">
                            <div className="text-5xl mb-4">💎</div>
                            <h3 className="text-2xl font-bold mb-4 text-[#008080] tracking-wider">EXCELLENCE</h3>
                            <p className="text-gray-700 font-light">We maintain the highest standards in everything we do, from our services to our customer care, ensuring every detail is perfect.</p>
                        </div>
                        <div className="bg-[#F5F5F5] p-8 shadow-lg text-center border border-gray-200">
                            <div className="text-5xl mb-4">🤝</div>
                            <h3 className="text-2xl font-bold mb-4 text-[#008080] tracking-wider">INTEGRITY</h3>
                            <p className="text-gray-700 font-light">We build lasting relationships through honesty, transparency, and genuine care for our clients' wellbeing and satisfaction.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-20 bg-[#333333]">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-4 text-white tracking-wider">MEET OUR EXPERT TEAM</h2>
                    <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto font-light">
                        Our talented stylists bring decades of combined experience and a passion for beauty that shows in every service.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                        {[
                            { name: "SARAH JOHNSON", role: "MASTER STYLIST & OWNER", exp: "15 YEARS EXPERIENCE", desc: "Specializes in color correction and balayage techniques" },
                            { name: "MICHAEL CHEN", role: "COLOR SPECIALIST", exp: "12 YEARS EXPERIENCE", desc: "Expert in creative coloring and hair transformations" },
                            { name: "EMMA DAVIS", role: "SPA DIRECTOR", exp: "10 YEARS EXPERIENCE", desc: "Licensed esthetician specializing in anti-aging treatments" }
                        ].map((member, i) => (
                            <div key={i} className="bg-[#F5F5F5] p-6 text-center border border-gray-300">
                                <div className="w-32 h-32 bg-[#008080] mx-auto mb-4"></div>
                                <h3 className="text-xl font-bold text-[#008080] mb-2 tracking-wider">{member.name}</h3>
                                <p className="text-gray-700 mb-1 font-semibold">{member.role}</p>
                                <p className="text-gray-600 mb-3 font-light">{member.exp}</p>
                                <p className="text-gray-600 text-sm font-light">{member.desc}</p>
                            </div>
                        ))}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "JESSICA MARTINEZ", role: "SENIOR STYLIST", exp: "8 YEARS EXPERIENCE", desc: "Bridal styling and special occasion expert" },
                            { name: "DAVID THOMPSON", role: "NAIL TECHNICIAN", exp: "7 YEARS EXPERIENCE", desc: "Certified in gel and acrylic nail artistry" },
                            { name: "RACHEL KIM", role: "MASSAGE THERAPIST", exp: "9 YEARS EXPERIENCE", desc: "Licensed in deep tissue and Swedish massage" }
                        ].map((member, i) => (
                            <div key={i} className="bg-[#F5F5F5] p-6 text-center border border-gray-300">
                                <div className="w-32 h-32 bg-[#008080] mx-auto mb-4"></div>
                                <h3 className="text-xl font-bold text-[#008080] mb-2 tracking-wider">{member.name}</h3>
                                <p className="text-gray-700 mb-1 font-semibold">{member.role}</p>
                                <p className="text-gray-600 mb-3 font-light">{member.exp}</p>
                                <p className="text-gray-600 text-sm font-light">{member.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-20 bg-[#F5F5F5]">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-[#333333] tracking-wider">WHY CHOOSE PURE SALON</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white p-8 shadow-lg border-l-4 border-[#008080]">
                            <h3 className="text-2xl font-bold mb-4 text-[#008080] tracking-wider">PREMIUM PRODUCTS</h3>
                            <p className="text-gray-700 font-light">We exclusively use top-tier professional products from leading brands like Olaplex, Redken, and Dermalogica to ensure the best results for your hair and skin.</p>
                        </div>
                        <div className="bg-white p-8 shadow-lg border-l-4 border-[#008080]">
                            <h3 className="text-2xl font-bold mb-4 text-[#008080] tracking-wider">CONTINUING EDUCATION</h3>
                            <p className="text-gray-700 font-light">Our team regularly attends workshops and training sessions to stay current with the latest techniques, trends, and innovations in the beauty industry.</p>
                        </div>
                        <div className="bg-white p-8 shadow-lg border-l-4 border-[#008080]">
                            <h3 className="text-2xl font-bold mb-4 text-[#008080] tracking-wider">PERSONALIZED CONSULTATIONS</h3>
                            <p className="text-gray-700 font-light">Every service begins with a thorough consultation to understand your needs, preferences, and lifestyle to create a customized beauty plan just for you.</p>
                        </div>
                        <div className="bg-white p-8 shadow-lg border-l-4 border-[#008080]">
                            <h3 className="text-2xl font-bold mb-4 text-[#008080] tracking-wider">MINIMALIST ATMOSPHERE</h3>
                            <p className="text-gray-700 font-light">Relax in our clean, sophisticated environment designed to provide a peaceful escape from your busy day while you receive world-class beauty treatments.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Awards & Recognition */}
            <section className="py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-[#333333] tracking-wider">AWARDS & RECOGNITION</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
                        <div className="p-6">
                            <div className="text-5xl mb-3">🏆</div>
                            <h3 className="font-bold text-[#008080] mb-2 tracking-wider">BEST SALON 2025</h3>
                            <p className="text-gray-600 text-sm font-light">City Beauty Awards</p>
                        </div>
                        <div className="p-6">
                            <div className="text-5xl mb-3">⭐</div>
                            <h3 className="font-bold text-[#008080] mb-2 tracking-wider">5-STAR RATED</h3>
                            <p className="text-gray-600 text-sm font-light">Google Reviews</p>
                        </div>
                        <div className="p-6">
                            <div className="text-5xl mb-3">🎖️</div>
                            <h3 className="font-bold text-[#008080] mb-2 tracking-wider">TOP COLORIST</h3>
                            <p className="text-gray-600 text-sm font-light">Hair Magazine 2024</p>
                        </div>
                        <div className="p-6">
                            <div className="text-5xl mb-3">💫</div>
                            <h3 className="font-bold text-[#008080] mb-2 tracking-wider">EXCELLENCE AWARD</h3>
                            <p className="text-gray-600 text-sm font-light">Beauty Industry 2023</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-[#333333] text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-white mb-6 tracking-wider">EXPERIENCE THE PURE DIFFERENCE</h2>
                    <p className="text-xl text-gray-400 mb-8 font-light">Join our family of satisfied clients and discover why we're the premier choice for beauty services</p>
                    <Link href="/contact" className="bg-[#008080] text-white px-8 py-4 text-lg font-bold hover:bg-[#006666] transition inline-block">
                        BOOK YOUR APPOINTMENT
                    </Link>
                </div>
            </section>
        </div>
    );
}
