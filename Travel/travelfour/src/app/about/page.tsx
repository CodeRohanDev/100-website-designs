import Image from "next/image";

export default function About() {
    return (
        <div className="min-h-screen bg-slate-50">
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-bold mb-4 text-blue-950">About Ocean Odyssey</h1>
                        <p className="text-2xl text-gray-600">Luxury cruising since 2005</p>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                        <div>
                            <h2 className="text-4xl font-bold mb-6 text-blue-950">Our Story</h2>
                            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                                For over 20 years, Ocean Odyssey has been setting the standard for luxury cruise experiences. Our fleet of modern vessels offers unparalleled comfort and service.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                From gourmet dining to world-class entertainment, we create unforgettable memories at sea. ⚓
                            </p>
                        </div>
                        <div className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl">
                            <Image src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80" alt="Cruise Ship" fill className="object-cover" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { icon: "🚢", number: "12", label: "Luxury Vessels" },
                            { icon: "🌍", number: "200+", label: "Destinations" },
                            { icon: "⭐", number: "500K+", label: "Happy Guests" },
                            { icon: "🏆", number: "50+", label: "Awards Won" }
                        ].map((stat, i) => (
                            <div key={i} className="bg-white p-8 rounded-lg shadow-lg">
                                <div className="text-6xl mb-4">{stat.icon}</div>
                                <div className="text-4xl font-bold text-cyan-600 mb-2">{stat.number}</div>
                                <div className="text-gray-700 font-semibold">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
