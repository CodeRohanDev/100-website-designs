import Image from "next/image";

export default function Portfolio() {
    const artworks = [
        { img: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&q=80", title: "Rainbow Dreams", category: "Abstract", gradient: "from-red-500 to-yellow-500" },
        { img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80", title: "Neon Nights", category: "Digital", gradient: "from-purple-500 to-pink-500" },
        { img: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&q=80", title: "Sunset Vibes", category: "Painting", gradient: "from-orange-500 to-red-500" },
        { img: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800&q=80", title: "Ocean Waves", category: "Mixed Media", gradient: "from-blue-500 to-cyan-500" },
        { img: "https://images.unsplash.com/photo-1533158326339-7f3cf2404354?w=800&q=80", title: "Spring Burst", category: "Acrylic", gradient: "from-green-500 to-yellow-500" },
        { img: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80", title: "Electric Dreams", category: "Digital", gradient: "from-cyan-500 to-purple-500" },
        { img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80", title: "Color Splash", category: "Abstract", gradient: "from-pink-500 to-orange-500" },
        { img: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=800&q=80", title: "Vibrant Life", category: "Painting", gradient: "from-red-500 to-pink-500" },
        { img: "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=800&q=80", title: "Gradient Flow", category: "Digital", gradient: "from-purple-500 to-blue-500" },
        { img: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=800&q=80", title: "Bold Strokes", category: "Abstract", gradient: "from-yellow-500 to-red-500" },
        { img: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&q=80", title: "Color Theory", category: "Mixed Media", gradient: "from-green-500 to-blue-500" },
        { img: "https://images.unsplash.com/photo-1515405295579-ba7b45403062?w=800&q=80", title: "Joyful Chaos", category: "Painting", gradient: "from-orange-500 to-pink-500" }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
            {/* Hero */}
            <section className="py-20 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-7xl font-black text-white mb-6">MY PORTFOLIO</h1>
                    <p className="text-2xl text-white font-bold">🎨 A Collection of Colorful Creations 🌈</p>
                </div>
            </section>

            {/* Filter Buttons */}
            <section className="py-12">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-wrap justify-center gap-4">
                        {["All", "Abstract", "Digital", "Painting", "Mixed Media", "Acrylic"].map((filter) => (
                            <button key={filter} className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full font-black hover:scale-105 transition transform">
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery Grid */}
            <section className="py-12 pb-20">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {artworks.map((work, i) => (
                            <div key={i} className="group relative aspect-square overflow-hidden rounded-3xl shadow-2xl">
                                <Image
                                    src={work.img}
                                    alt={work.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition duration-500"
                                />
                                <div className={`absolute inset-0 bg-gradient-to-t ${work.gradient} opacity-0 group-hover:opacity-90 transition duration-300 flex items-end`}>
                                    <div className="p-6 w-full">
                                        <p className="text-white text-sm font-bold mb-2">{work.category}</p>
                                        <h3 className="text-white text-3xl font-black">{work.title}</h3>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
