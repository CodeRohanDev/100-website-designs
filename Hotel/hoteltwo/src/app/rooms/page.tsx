import Link from "next/link";
import Image from "next/image";

export default function Rooms() {
    const rooms = [
        { name: "Garden View Room", size: "350 sq ft", price: "$249", features: ["Queen bed", "Garden view", "Private balcony", "Free WiFi"], img: "photo-1618773928121-c32242e63f39" },
        { name: "Ocean View Room", size: "400 sq ft", price: "$299", features: ["King bed", "Ocean view", "Mini fridge", "Coffee maker"], img: "photo-1520250497591-112f2f40a3f4" },
        { name: "Beachfront Suite", size: "600 sq ft", price: "$499", features: ["Living area", "Beach access", "Kitchenette", "Premium amenities"], img: "photo-1571896349842-33c89424de2d" },
        { name: "Oceanfront Villa", size: "1000 sq ft", price: "$799", features: ["Two bedrooms", "Private pool", "Full kitchen", "Butler service"], img: "photo-1582719478250-c89cae4dc85b" }
    ];

    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 flex items-center bg-gradient-to-r from-cyan-600 to-orange-500">
                <div className="max-w-7xl mx-auto px-4 text-white">
                    <h1 className="text-6xl font-bold mb-4">Rooms & Suites</h1>
                    <p className="text-2xl">Your perfect beachfront retreat</p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 space-y-16">
                    {rooms.map((room, i) => (
                        <div key={i} className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                            <div className={`relative h-96 rounded-2xl overflow-hidden ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                                <Image src={`https://images.unsplash.com/${room.img}?w=800&q=80`} alt={room.name} fill className="object-cover" />
                            </div>
                            <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                                <h2 className="text-4xl font-bold mb-4 text-gray-900">{room.name}</h2>
                                <p className="text-xl text-gray-600 mb-4">{room.size}</p>
                                <p className="text-3xl text-cyan-600 font-bold mb-6">From {room.price}/night</p>
                                <ul className="space-y-2 mb-6">
                                    {room.features.map((feature, j) => (
                                        <li key={j} className="flex items-center text-gray-700">
                                            <span className="text-cyan-600 mr-2">✓</span> {feature}
                                        </li>
                                    ))}
                                </ul>
                                <Link href="/contact" className="inline-block bg-gradient-to-r from-cyan-500 to-orange-500 text-white px-8 py-3 font-bold rounded-full hover:shadow-lg transition">BOOK NOW</Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
