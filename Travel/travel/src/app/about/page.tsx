import Image from "next/image";

export default function About() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="relative h-96 flex items-center">
                <Image
                    src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=80"
                    alt="About Us"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-slate-900/60"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-bold text-white mb-4">About Wanderlust</h1>
                    <p className="text-2xl text-gray-200">Creating unforgettable adventures since 2010</p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-5xl font-bold mb-6 text-slate-900">Our Story</h2>
                            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                                Founded in 2010, Wanderlust Adventures was born from a passion for exploration and a desire to share the world's most incredible destinations with fellow adventurers.
                            </p>
                            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                                What started as a small team of travel enthusiasts has grown into a premier luxury adventure travel company, serving thousands of satisfied travelers from around the globe.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                We believe that travel should be transformative, comfortable, and unforgettable. That's why we combine luxury accommodations with authentic adventure experiences.
                            </p>
                        </div>
                        <div className="relative h-[600px] rounded-lg overflow-hidden shadow-2xl">
                            <Image
                                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80"
                                alt="Our Story"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-bold mb-4 text-slate-900">Our Values</h2>
                        <p className="text-xl text-gray-600">What drives us every day</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: "🌍", title: "Sustainability", desc: "We're committed to responsible travel that protects our planet for future generations." },
                            { icon: "⭐", title: "Excellence", desc: "We deliver exceptional experiences through attention to detail and premium service." },
                            { icon: "🤝", title: "Authenticity", desc: "We create genuine connections between travelers and local cultures." }
                        ].map((value, i) => (
                            <div key={i} className="bg-white p-8 rounded-lg shadow-lg text-center">
                                <div className="text-6xl mb-4">{value.icon}</div>
                                <h3 className="text-2xl font-bold mb-4 text-slate-900">{value.title}</h3>
                                <p className="text-gray-700 leading-relaxed">{value.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-bold mb-4 text-slate-900">Meet Our Team</h2>
                        <p className="text-xl text-gray-600">Passionate travel experts dedicated to your adventure</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { name: "Sarah Mitchell", role: "Founder & CEO", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
                            { name: "James Rodriguez", role: "Head of Operations", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
                            { name: "Emily Chen", role: "Travel Designer", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
                            { name: "Michael Brown", role: "Adventure Guide", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" }
                        ].map((member, i) => (
                            <div key={i} className="text-center">
                                <div className="relative h-80 mb-4 rounded-lg overflow-hidden">
                                    <Image
                                        src={member.img}
                                        alt={member.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
                                <p className="text-amber-500 font-semibold">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="py-24 bg-slate-900 text-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { number: "15+", label: "Years Experience" },
                            { number: "100+", label: "Destinations" },
                            { number: "10,000+", label: "Happy Travelers" },
                            { number: "98%", label: "Satisfaction Rate" }
                        ].map((stat, i) => (
                            <div key={i}>
                                <div className="text-5xl font-bold text-amber-500 mb-2">{stat.number}</div>
                                <div className="text-gray-400 font-semibold">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
