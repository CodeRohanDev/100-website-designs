import Link from "next/link";
import Image from "next/image";

export default function Destinations() {
    const destinations = [
        { img: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&q=80", title: "Bali, Indonesia", wifi: "100 Mbps", cost: "$800/mo" },
        { img: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80", title: "Lisbon, Portugal", wifi: "200 Mbps", cost: "$1,200/mo" },
        { img: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80", title: "Medellín, Colombia", wifi: "150 Mbps", cost: "$900/mo" },
        { img: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=80", title: "Reykjavik, Iceland", wifi: "300 Mbps", cost: "$1,500/mo" },
        { img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", title: "Chiang Mai, Thailand", wifi: "120 Mbps", cost: "$700/mo" },
        { img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80", title: "Barcelona, Spain", wifi: "180 Mbps", cost: "$1,300/mo" }
    ];

    return (
        <div className="min-h-screen bg-white">
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-extrabold mb-4 text-gray-900">Nomad Destinations</h1>
                        <p className="text-2xl text-gray-600">Work from the world's best remote work hubs</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {destinations.map((dest, i) => (
                            <div key={i} className="group relative aspect-square overflow-hidden rounded-3xl shadow-xl">
                                <Image src={dest.img} alt={dest.title} fill className="object-cover group-hover:scale-110 transition duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent">
                                    <div className="absolute bottom-0 left-0 right-0 p-8">
                                        <h3 className="text-white text-3xl font-bold mb-2">{dest.title}</h3>
                                        <div className="flex justify-between items-center">
                                            <span className="text-indigo-300 font-semibold">📶 {dest.wifi}</span>
                                            <span className="text-pink-300 font-semibold">💰 {dest.cost}</span>
                                        </div>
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
