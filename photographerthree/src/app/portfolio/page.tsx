import Image from "next/image";

export default function Portfolio() {
    const photos = [
        { img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80", title: "Luxury Wedding", category: "WEDDINGS" },
        { img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80", title: "Executive Portrait", category: "CORPORATE" },
        { img: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80", title: "Gala Event", category: "EVENTS" },
        { img: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80", title: "Editorial Shoot", category: "EDITORIAL" },
        { img: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80", title: "Lifestyle Luxury", category: "LIFESTYLE" },
        { img: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80", title: "Celebration", category: "EVENTS" },
        { img: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80", title: "Ceremony", category: "WEDDINGS" },
        { img: "https://images.unsplash.com/photo-1502635385003-ee1e6a1a742d?w=800&q=80", title: "Professional", category: "CORPORATE" },
        { img: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80", title: "Destination", category: "WEDDINGS" },
        { img: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80", title: "Studio Session", category: "CORPORATE" },
        { img: "https://images.unsplash.com/photo-1464047736614-af63643285bf?w=800&q=80", title: "Golden Moment", category: "LIFESTYLE" },
        { img: "https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&q=80", title: "Reception", category: "EVENTS" }
    ];

    return (
        <div className="min-h-screen bg-slate-950">
            {/* Hero */}
            <section className="py-24 bg-slate-900">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-bold mb-6 text-white">PORTFOLIO</h1>
                    <div className="w-24 h-1 bg-amber-500 mx-auto mb-4"></div>
                    <p className="text-xl text-slate-400">A showcase of excellence</p>
                </div>
            </section>

            {/* Filter */}
            <section className="py-12 border-b border-amber-500/20">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-wrap justify-center gap-6">
                        {["ALL", "WEDDINGS", "CORPORATE", "EVENTS", "EDITORIAL", "LIFESTYLE"].map((filter) => (
                            <button key={filter} className="text-slate-400 hover:text-amber-500 transition font-bold tracking-wider">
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
                            <div key={i} className="group relative aspect-[3/4] overflow-hidden">
                                <Image
                                    src={photo.img}
                                    alt={photo.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent opacity-0 group-hover:opacity-100 transition duration-300">
                                    <div className="absolute bottom-0 left-0 right-0 p-6">
                                        <p className="text-amber-500 text-sm font-bold mb-2 tracking-widest">{photo.category}</p>
                                        <h3 className="text-white text-xl font-bold">{photo.title}</h3>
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
