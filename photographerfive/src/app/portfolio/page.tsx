import Image from "next/image";

export default function Portfolio() {
    const photos = [
        { img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80", title: "Elegant Wedding", category: "Weddings" },
        { img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80", title: "Refined Portrait", category: "Portraits" },
        { img: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80", title: "Distinguished Event", category: "Events" },
        { img: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80", title: "Fine Art", category: "Fine Art" },
        { img: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80", title: "Timeless Moment", category: "Lifestyle" },
        { img: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80", title: "Celebration", category: "Events" },
        { img: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80", title: "Ceremony", category: "Weddings" },
        { img: "https://images.unsplash.com/photo-1502635385003-ee1e6a1a742d?w=800&q=80", title: "Classic Portrait", category: "Portraits" },
        { img: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80", title: "Golden Hour", category: "Fine Art" },
        { img: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80", title: "Studio Session", category: "Portraits" },
        { img: "https://images.unsplash.com/photo-1464047736614-af63643285bf?w=800&q=80", title: "Sunset", category: "Lifestyle" },
        { img: "https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&q=80", title: "Reception", category: "Events" }
    ];

    return (
        <div className="min-h-screen bg-neutral-50">
            {/* Hero */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-serif italic mb-6 text-rose-900">Portfolio</h1>
                    <div className="w-24 h-px bg-rose-800 mx-auto mb-4"></div>
                    <p className="text-xl text-neutral-600">A collection of timeless photography</p>
                </div>
            </section>

            {/* Filter */}
            <section className="py-12 border-b border-rose-900/10">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-wrap justify-center gap-6">
                        {["All", "Weddings", "Portraits", "Events", "Fine Art", "Lifestyle"].map((filter) => (
                            <button key={filter} className="text-neutral-700 hover:text-rose-900 transition">
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Gallery */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {photos.map((photo, i) => (
                            <div key={i} className="group relative aspect-[4/5] overflow-hidden">
                                <Image
                                    src={photo.img}
                                    alt={photo.title}
                                    fill
                                    className="object-cover group-hover:scale-105 transition duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-rose-950/90 to-transparent opacity-0 group-hover:opacity-100 transition duration-300">
                                    <div className="absolute bottom-0 left-0 right-0 p-6">
                                        <p className="text-rose-300 text-sm mb-2">{photo.category}</p>
                                        <h3 className="text-neutral-50 text-xl font-serif italic">{photo.title}</h3>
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
