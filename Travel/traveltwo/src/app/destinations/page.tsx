import Link from "next/link";
import Image from "next/image";

export default function Destinations() {
    const destinations = [
        { img: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&q=80", title: "Thailand", price: "From $599", emoji: "🏝️" },
        { img: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80", title: "Peru", price: "From $799", emoji: "⛰️" },
        { img: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=80", title: "Iceland", price: "From $899", emoji: "🌋" },
        { img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80", title: "New Zealand", price: "From $1,299", emoji: "🏔️" },
        { img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", title: "Switzerland", price: "From $1,099", emoji: "🎿" },
        { img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80", title: "Kenya", price: "From $999", emoji: "🦁" }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-orange-50">
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-extrabold mb-4 text-gray-900">🌍 Destinations</h1>
                        <p className="text-2xl text-gray-600">Where will you go next?</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {destinations.map((dest, i) => (
                            <div key={i} className="group relative aspect-square overflow-hidden rounded-3xl shadow-xl">
                                <Image src={dest.img} alt={dest.title} fill className="object-cover group-hover:scale-110 transition duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-t from-purple-900 via-purple-900/50 to-transparent">
                                    <div className="absolute bottom-0 left-0 right-0 p-8">
                                        <div className="text-5xl mb-2">{dest.emoji}</div>
                                        <h3 className="text-white text-3xl font-bold mb-2">{dest.title}</h3>
                                        <p className="text-orange-400 font-bold text-xl">{dest.price}</p>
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
