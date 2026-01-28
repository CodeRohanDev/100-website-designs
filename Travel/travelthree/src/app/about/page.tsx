import Image from "next/image";

export default function About() {
    return (
        <div className="min-h-screen bg-stone-50">
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-bold mb-4 text-emerald-900">Our Mission</h1>
                        <p className="text-2xl text-gray-600">Protecting the planet through sustainable tourism</p>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                        <div>
                            <h2 className="text-4xl font-bold mb-6 text-emerald-900">Why EcoVoyage?</h2>
                            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                                Founded in 2020, EcoVoyage was created with a simple mission: prove that travel doesn't have to harm the planet.
                            </p>
                            <p className="text-lg text-gray-700 leading-relaxed">
                                We're 100% carbon neutral, support local communities, and protect wildlife habitats. Every trip makes a positive impact. 🌍
                            </p>
                        </div>
                        <div className="relative h-[500px] rounded-lg overflow-hidden shadow-2xl">
                            <Image src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80" alt="Nature" fill className="object-cover" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { icon: "🌳", number: "50,000+", label: "Trees Planted" },
                            { icon: "♻️", number: "100%", label: "Carbon Neutral" },
                            { icon: "🌊", number: "25+", label: "Ocean Cleanups" },
                            { icon: "🐾", number: "15", label: "Wildlife Projects" }
                        ].map((stat, i) => (
                            <div key={i} className="bg-white p-8 rounded-lg shadow-lg">
                                <div className="text-6xl mb-4">{stat.icon}</div>
                                <div className="text-4xl font-bold text-emerald-700 mb-2">{stat.number}</div>
                                <div className="text-gray-700 font-semibold">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
