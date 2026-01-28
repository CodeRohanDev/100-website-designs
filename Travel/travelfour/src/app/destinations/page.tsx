import Link from "next/link";
import Image from "next/image";

export default function Destinations() {
    const destinations = [
        { img: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80", title: "Caribbean Islands", ports: "15 Ports" },
        { img: "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=800&q=80", title: "Mediterranean Coast", ports: "20 Ports" },
        { img: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=80", title: "Northern Europe", ports: "12 Ports" },
        { img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80", title: "Asian Wonders", ports: "18 Ports" },
        { img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", title: "Alaska & Canada", ports: "10 Ports" },
        { img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80", title: "South Pacific", ports: "14 Ports" }
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-bold mb-4 text-blue-950">Our Destinations</h1>
                        <p className="text-2xl text-gray-600">Sail to the world's most beautiful ports</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {destinations.map((dest, i) => (
                            <div key={i} className="relative h-96 overflow-hidden rounded-lg shadow-xl group">
                                <Image src={dest.img} alt={dest.title} fill className="object-cover group-hover:scale-105 transition duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 to-transparent">
                                    <div className="absolute bottom-0 left-0 right-0 p-8">
                                        <h3 className="text-white text-4xl font-bold mb-2">{dest.title}</h3>
                                        <p className="text-cyan-300 font-semibold text-xl">⚓ {dest.ports}</p>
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
