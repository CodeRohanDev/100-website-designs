import Image from "next/image";

export default function About() {
    return (
        <div className="min-h-screen bg-stone-100">
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-serif font-bold mb-4 text-stone-900">About Heritage Routes</h1>
                        <p className="text-2xl text-stone-600">Preserving history through travel since 2010</p>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
                        <div>
                            <h2 className="text-4xl font-serif font-bold mb-6 text-stone-900">Our Mission</h2>
                            <p className="text-lg text-stone-700 mb-6 leading-relaxed">
                                Heritage Routes was founded by historians and archaeologists passionate about sharing the world's cultural treasures with curious travelers.
                            </p>
                            <p className="text-lg text-stone-700 leading-relaxed">
                                We believe that understanding history enriches our present and shapes our future. Every tour is led by PhD-level experts. 🏛️
                            </p>
                        </div>
                        <div className="relative h-[500px] border-4 border-amber-600 overflow-hidden">
                            <Image src="https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&q=80" alt="Historical Site" fill className="object-cover" />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { icon: "🎓", number: "50+", label: "Expert Guides" },
                            { icon: "🏛️", number: "100+", label: "UNESCO Sites" },
                            { icon: "📚", number: "15K+", label: "Travelers" },
                            { icon: "🌍", number: "40+", label: "Countries" }
                        ].map((stat, i) => (
                            <div key={i} className="bg-stone-900 p-8 border-4 border-amber-600">
                                <div className="text-6xl mb-4">{stat.icon}</div>
                                <div className="text-4xl font-serif font-bold text-amber-500 mb-2">{stat.number}</div>
                                <div className="text-stone-400 font-semibold">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
