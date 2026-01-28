import Link from "next/link";
import Image from "next/image";

export default function Rooms() {
    const rooms = [
        { name: "Deluxe Room", size: "400 sq ft", price: "$399", features: ["King bed", "City view", "Marble bathroom", "Mini bar"], img: "photo-1611892440504-42a792e24d32" },
        { name: "Executive Suite", size: "650 sq ft", price: "$599", features: ["Separate living area", "Skyline view", "Walk-in closet", "Premium amenities"], img: "photo-1582719478250-c89cae4dc85b" },
        { name: "Presidential Suite", size: "1200 sq ft", price: "$1,299", features: ["Two bedrooms", "Panoramic views", "Private terrace", "Butler service"], img: "photo-1631049307264-da0ec9d70304" },
        { name: "Penthouse Suite", size: "2000 sq ft", price: "$2,499", features: ["Three bedrooms", "360° views", "Private elevator", "Personal chef available"], img: "photo-1590490360182-c33d57733427" }
    ];

    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 flex items-center bg-gradient-to-r from-slate-900 to-slate-700">
                <div className="max-w-7xl mx-auto px-4 text-white">
                    <h1 className="text-6xl font-bold mb-4">Rooms & Suites</h1>
                    <p className="text-2xl">Elegantly appointed accommodations</p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="space-y-16">
                        {rooms.map((room, i) => (
                            <div key={i} className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                                <div className={`relative h-96 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                                    <Image src={`https://images.unsplash.com/${room.img}?w=800&q=80`} alt={room.name} fill className="object-cover" />
                                </div>
                                <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                                    <h2 className="text-4xl font-bold mb-4 text-gray-900">{room.name}</h2>
                                    <p className="text-xl text-gray-600 mb-4">{room.size}</p>
                                    <p className="text-3xl text-amber-600 font-bold mb-6">From {room.price}/night</p>
                                    <ul className="space-y-2 mb-6">
                                        {room.features.map((feature, j) => (
                                            <li key={j} className="flex items-center text-gray-700">
                                                <span className="text-amber-600 mr-2">✓</span> {feature}
                                            </li>
                                        ))}
                                    </ul>
                                    <Link href="/contact" className="inline-block bg-amber-600 text-white px-8 py-3 font-semibold hover:bg-amber-700 transition">BOOK NOW</Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
