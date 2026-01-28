import Image from "next/image";

export default function About() {
    return (
        <div className="min-h-screen bg-white">
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-extrabold mb-4 text-gray-900">About Nomad Hub</h1>
                        <p className="text-2xl text-gray-600">Empowering remote workers since 2018</p>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                        <div>
                            <h2 className="text-4xl font-bold mb-6 text-gray-900">Our Mission</h2>
                            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                                Nomad Hub was created to help remote workers live their dream lifestyle. We provide everything you need to work productively from anywhere.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                Join our global community of 10,000+ digital nomads working from paradise. 💻🌴
                            </p>
                        </div>
                        <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                            <Image src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80" alt="Digital Nomads" fill className="object-cover" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { icon: "👥", number: "10K+", label: "Nomads" },
                            { icon: "🌍", number: "50+", label: "Cities" },
                            { icon: "💻", number: "100+", label: "Coworking Spaces" },
                            { icon: "⭐", number: "4.9", label: "Rating" }
                        ].map((stat, i) => (
                            <div key={i} className="bg-gradient-to-br from-indigo-50 to-pink-50 p-8 rounded-3xl shadow-lg">
                                <div className="text-6xl mb-4">{stat.icon}</div>
                                <div className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent mb-2">{stat.number}</div>
                                <div className="text-gray-700 font-semibold">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
