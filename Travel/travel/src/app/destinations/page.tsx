import Link from "next/link";
import Image from "next/image";

export default function Destinations() {
    const destinations = [
        { img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", title: "Swiss Alps", country: "Switzerland", tours: "12 Tours" },
        { img: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80", title: "Maldives", country: "Indian Ocean", tours: "8 Tours" },
        { img: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=80", title: "Iceland", country: "Iceland", tours: "10 Tours" },
        { img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80", title: "African Safari", country: "Kenya & Tanzania", tours: "15 Tours" },
        { img: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80", title: "Amazon Rainforest", country: "Brazil", tours: "6 Tours" },
        { img: "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=800&q=80", title: "Arctic Circle", country: "Norway", tours: "7 Tours" },
        { img: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&q=80", title: "Canadian Rockies", country: "Canada", tours: "9 Tours" },
        { img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80", title: "New Zealand", country: "New Zealand", tours: "11 Tours" },
        { img: "https://images.unsplash.com/photo-1528164344705-47542687000d?w=800&q=80", title: "Patagonia", country: "Argentina & Chile", tours: "8 Tours" }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="relative h-96 flex items-center">
                <Image
                    src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=1920&q=80"
                    alt="Destinations"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-slate-900/60"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-bold text-white mb-4">Our Destinations</h1>
                    <p className="text-2xl text-gray-200">Explore the world's most incredible places</p>
                </div>
            </section>

            {/* Destinations Grid */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {destinations.map((dest, i) => (
                            <div key={i} className="group relative aspect-[4/5] overflow-hidden rounded-lg shadow-xl">
                                <Image
                                    src={dest.img}
                                    alt={dest.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent">
                                    <div className="absolute bottom-0 left-0 right-0 p-8">
                                        <p className="text-amber-500 font-semibold mb-2">{dest.country}</p>
                                        <h3 className="text-white text-3xl font-bold mb-2">{dest.title}</h3>
                                        <p className="text-gray-300">{dest.tours}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-slate-900 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-bold mb-6 text-amber-500">Can't Find Your Dream Destination?</h2>
                    <p className="text-xl text-gray-300 mb-12">
                        Contact us for custom travel planning
                    </p>
                    <Link href="/contact" className="inline-block bg-amber-500 text-slate-900 px-12 py-4 font-bold hover:bg-amber-600 transition">
                        CONTACT US
                    </Link>
                </div>
            </section>
        </div>
    );
}
