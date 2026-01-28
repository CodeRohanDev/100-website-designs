import Image from "next/image";

export default function Portfolio() {
    const categories = ["All", "Digital Art", "Photography", "Painting", "Mixed Media"];

    const works = [
        { img: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&q=80", title: "Abstract Dreams", category: "Digital Art", year: "2025" },
        { img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80", title: "Urban Portrait", category: "Photography", year: "2025" },
        { img: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&q=80", title: "City Lights", category: "Mixed Media", year: "2024" },
        { img: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800&q=80", title: "Color Explosion", category: "Painting", year: "2024" },
        { img: "https://images.unsplash.com/photo-1533158326339-7f3cf2404354?w=800&q=80", title: "Nature's Canvas", category: "Painting", year: "2024" },
        { img: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80", title: "Modern Minimalism", category: "Digital Art", year: "2024" },
        { img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80", title: "Creative Space", category: "Photography", year: "2023" },
        { img: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800&q=80", title: "Geometric Forms", category: "Mixed Media", year: "2023" },
        { img: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&q=80", title: "Fluid Motion", category: "Painting", year: "2023" },
        { img: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=800&q=80", title: "Digital Landscape", category: "Digital Art", year: "2023" },
        { img: "https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=800&q=80", title: "Street Stories", category: "Photography", year: "2023" },
        { img: "https://images.unsplash.com/photo-1515405295579-ba7b45403062?w=800&q=80", title: "Texture Study", category: "Mixed Media", year: "2023" }
    ];

    return (
        <div className="min-h-screen bg-black text-white">
            {/* Hero */}
            <section className="relative h-[400px] flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-b from-zinc-900 to-black"></div>
                <div className="relative z-10 text-center">
                    <h1 className="text-6xl font-bold mb-4">MY <span className="text-orange-500">PORTFOLIO</span></h1>
                    <p className="text-xl text-gray-400">A collection of my creative works</p>
                </div>
            </section>

            {/* Filter */}
            <section className="py-8 bg-zinc-900 sticky top-20 z-40 border-b border-orange-500/20">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-wrap justify-center gap-4">
                        {categories.map((cat, i) => (
                            <button key={i} className="px-6 py-2 border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-black transition font-bold">
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Portfolio Grid */}
            <section className="py-20 bg-black">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {works.map((work, i) => (
                            <div key={i} className="group relative aspect-square overflow-hidden cursor-pointer">
                                <Image
                                    src={work.img}
                                    alt={work.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent opacity-0 group-hover:opacity-100 transition duration-300">
                                    <div className="absolute bottom-0 left-0 right-0 p-6">
                                        <p className="text-orange-500 text-sm font-bold mb-1">{work.category} • {work.year}</p>
                                        <h3 className="text-white text-2xl font-bold">{work.title}</h3>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-zinc-900 text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold mb-6">INTERESTED IN A <span className="text-orange-500">COMMISSION?</span></h2>
                    <p className="text-xl text-gray-400 mb-8">Let's create something unique together</p>
                    <a href="/contact" className="inline-block bg-orange-500 text-black px-12 py-4 text-lg font-bold hover:bg-orange-600 transition">
                        GET IN TOUCH
                    </a>
                </div>
            </section>
        </div>
    );
}
