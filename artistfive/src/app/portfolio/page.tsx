import Image from "next/image";

export default function Portfolio() {
    const artworks = [
        { img: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&q=80", title: "NEON DREAMS", category: "3D ART" },
        { img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80", title: "CYBER CITY", category: "DIGITAL" },
        { img: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&q=80", title: "TECH NOIR", category: "CONCEPT" },
        { img: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800&q=80", title: "FUTURE VISION", category: "ABSTRACT" },
        { img: "https://images.unsplash.com/photo-1533158326339-7f3cf2404354?w=800&q=80", title: "DIGITAL REALM", category: "3D ART" },
        { img: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80", title: "NEON PULSE", category: "DIGITAL" },
        { img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80", title: "CYBER SPACE", category: "CONCEPT" },
        { img: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=800&q=80", title: "TECH WAVE", category: "ABSTRACT" },
        { img: "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=800&q=80", title: "FUTURE SCAPE", category: "3D ART" },
        { img: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=800&q=80", title: "NEON GRID", category: "DIGITAL" },
        { img: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&q=80", title: "CYBER PUNK", category: "CONCEPT" },
        { img: "https://images.unsplash.com/photo-1515405295579-ba7b45403062?w=800&q=80", title: "TECH FUTURE", category: "ABSTRACT" }
    ];

    return (
        <div className="min-h-screen bg-black text-white">
            {/* Hero */}
            <section className="py-20 bg-gradient-to-r from-cyan-900 to-pink-900">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-7xl font-black mb-6 uppercase tracking-tight">PORTFOLIO</h1>
                    <p className="text-2xl text-gray-300 uppercase tracking-widest">My Digital Creations</p>
                </div>
            </section>

            {/* Filter */}
            <section className="py-12 bg-gray-900 border-b-2 border-cyan-500/30">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-wrap justify-center gap-4">
                        {["ALL", "3D ART", "DIGITAL", "CONCEPT", "ABSTRACT"].map((filter) => (
                            <button key={filter} className="border-2 border-cyan-500 text-cyan-400 px-6 py-3 font-black hover:bg-cyan-500 hover:text-black transition uppercase tracking-wide">
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery */}
            <section className="py-20 bg-gradient-to-b from-black to-gray-900">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {artworks.map((work, i) => (
                            <div key={i} className="group relative aspect-square overflow-hidden border-2 border-cyan-500/30 hover:border-pink-500 transition">
                                <Image
                                    src={work.img}
                                    alt={work.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition duration-300">
                                    <div className="absolute bottom-0 left-0 right-0 p-6">
                                        <p className="text-cyan-400 text-sm font-bold mb-2 tracking-widest">{work.category}</p>
                                        <h3 className="text-white text-2xl font-black tracking-tight">{work.title}</h3>
                                    </div>
                                </div>
                                <div className="absolute top-4 right-4 w-3 h-3 bg-cyan-400 rounded-full animate-pulse"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
