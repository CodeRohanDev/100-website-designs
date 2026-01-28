import Link from "next/link";
import Image from "next/image";

export default function Destinations() {
    const destinations = [
        { img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80", title: "Costa Rica", impact: "Rainforest Conservation" },
        { img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", title: "Norway", impact: "Renewable Energy" },
        { img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80", title: "New Zealand", impact: "Zero Waste Tourism" },
        { img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80", title: "Kenya", impact: "Wildlife Protection" },
        { img: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=80", title: "Iceland", impact: "Geothermal Energy" },
        { img: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80", title: "Peru", impact: "Indigenous Communities" }
    ];

    return (
        <div className="min-h-screen bg-stone-50">
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-bold mb-4 text-emerald-900">Sustainable Destinations</h1>
                        <p className="text-2xl text-gray-600">Protected natural wonders around the world</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {destinations.map((dest, i) => (
                            <div key={i} className="group relative aspect-[4/5] overflow-hidden rounded-lg shadow-xl">
                                <Image src={dest.img} alt={dest.title} fill className="object-cover group-hover:scale-105 transition duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-t from-emerald-900 via-emerald-900/50 to-transparent">
                                    <div className="absolute bottom-0 left-0 right-0 p-8">
                                        <h3 className="text-white text-3xl font-bold mb-2">{dest.title}</h3>
                                        <p className="text-lime-300 font-semibold">🌿 {dest.impact}</p>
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
