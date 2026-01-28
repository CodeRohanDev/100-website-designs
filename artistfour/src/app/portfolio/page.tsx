import Image from "next/image";

export default function Portfolio() {
    const artworks = [
        { img: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&q=80", title: "Golden Era", year: "2024", medium: "Oil on Canvas" },
        { img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80", title: "Nostalgic Memories", year: "2024", medium: "Watercolor" },
        { img: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&q=80", title: "Classic Portrait", year: "2023", medium: "Oil on Canvas" },
        { img: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800&q=80", title: "Vintage Still Life", year: "2023", medium: "Acrylic" },
        { img: "https://images.unsplash.com/photo-1533158326339-7f3cf2404354?w=800&q=80", title: "Timeless Beauty", year: "2023", medium: "Oil on Canvas" },
        { img: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80", title: "Sepia Dreams", year: "2022", medium: "Mixed Media" },
        { img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&q=80", title: "Antique Study", year: "2022", medium: "Charcoal" },
        { img: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=800&q=80", title: "Heritage", year: "2022", medium: "Oil on Canvas" },
        { img: "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=800&q=80", title: "Classical Elegance", year: "2021", medium: "Watercolor" },
        { img: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=800&q=80", title: "Retro Vibes", year: "2021", medium: "Acrylic" },
        { img: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&q=80", title: "Old World Charm", year: "2021", medium: "Oil on Canvas" },
        { img: "https://images.unsplash.com/photo-1515405295579-ba7b45403062?w=800&q=80", title: "Bygone Days", year: "2020", medium: "Mixed Media" }
    ];

    return (
        <div className="min-h-screen bg-amber-50">
            {/* Hero */}
            <section className="py-20 bg-amber-900 text-amber-50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-serif font-bold mb-6">Portfolio</h1>
                    <div className="w-24 h-1 bg-amber-500 mx-auto mb-4"></div>
                    <p className="text-2xl font-serif italic">A Collection of Timeless Works</p>
                </div>
            </section>

            {/* Filter */}
            <section className="py-12 bg-white border-b-4 border-amber-800">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-wrap justify-center gap-4">
                        {["All Works", "Oil Paintings", "Watercolor", "Portraits", "Still Life", "Landscapes"].map((filter) => (
                            <button key={filter} className="bg-amber-800 text-amber-50 px-6 py-2 font-serif hover:bg-amber-900 transition border-2 border-amber-900">
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {artworks.map((work, i) => (
                            <div key={i} className="group">
                                <div className="border-8 border-double border-amber-800 p-4 bg-white hover:shadow-2xl transition">
                                    <div className="relative aspect-[3/4] overflow-hidden mb-4">
                                        <Image
                                            src={work.img}
                                            alt={work.title}
                                            fill
                                            className="object-cover sepia-[0.3] group-hover:sepia-0 transition duration-700"
                                        />
                                    </div>
                                    <div className="text-center">
                                        <h3 className="text-xl font-serif font-bold text-amber-900 mb-1">{work.title}</h3>
                                        <p className="text-amber-700 font-serif italic text-sm mb-1">{work.year}</p>
                                        <p className="text-amber-600 font-serif text-sm">{work.medium}</p>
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
