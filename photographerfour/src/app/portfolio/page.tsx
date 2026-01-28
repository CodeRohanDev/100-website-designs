import Image from "next/image";

export default function Portfolio() {
    const photos = [
        { img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80", title: "Creative Wedding", category: "Weddings", gradient: "from-teal-500 to-cyan-500" },
        { img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80", title: "Artistic Portrait", category: "Portraits", gradient: "from-coral-500 to-pink-500" },
        { img: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80", title: "Event Story", category: "Events", gradient: "from-purple-500 to-indigo-500" },
        { img: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80", title: "Nature Art", category: "Creative", gradient: "from-green-500 to-teal-500" },
        { img: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80", title: "Lifestyle", category: "Lifestyle", gradient: "from-orange-500 to-red-500" },
        { img: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80", title: "Celebration", category: "Events", gradient: "from-blue-500 to-purple-500" },
        { img: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80", title: "Ceremony", category: "Weddings", gradient: "from-pink-500 to-rose-500" },
        { img: "https://images.unsplash.com/photo-1502635385003-ee1e6a1a742d?w=800&q=80", title: "Urban Portrait", category: "Portraits", gradient: "from-cyan-500 to-blue-500" },
        { img: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=80", title: "Golden Hour", category: "Creative", gradient: "from-yellow-500 to-orange-500" },
        { img: "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80", title: "Studio Art", category: "Portraits", gradient: "from-indigo-500 to-purple-500" },
        { img: "https://images.unsplash.com/photo-1464047736614-af63643285bf?w=800&q=80", title: "Sunset", category: "Lifestyle", gradient: "from-red-500 to-pink-500" },
        { img: "https://images.unsplash.com/photo-1529636798458-92182e662485?w=800&q=80", title: "Reception", category: "Events", gradient: "from-teal-500 to-green-500" }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-coral-50">
            {/* Hero */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-bold mb-6 text-gray-900">Portfolio</h1>
                    <p className="text-xl text-gray-600">A collection of creative captures</p>
                </div>
            </section>

            {/* Filter */}
            <section className="py-12">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="flex flex-wrap justify-center gap-4">
                        {["All", "Weddings", "Portraits", "Events", "Creative", "Lifestyle"].map((filter) => (
                            <button key={filter} className="bg-white text-gray-700 px-6 py-3 rounded-full hover:bg-teal-600 hover:text-white transition font-semibold shadow-sm">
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
                            <div key={i} className="group relative aspect-square overflow-hidden rounded-3xl shadow-lg">
                                <Image
                                    src={photo.img}
                                    alt={photo.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition duration-700"
                                />
                                <div className={`absolute inset-0 bg-gradient-to-t ${photo.gradient} opacity-0 group-hover:opacity-80 transition duration-300`}>
                                    <div className="absolute bottom-0 left-0 right-0 p-6">
                                        <p className="text-white text-sm font-semibold mb-2">{photo.category}</p>
                                        <h3 className="text-white text-2xl font-bold">{photo.title}</h3>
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
