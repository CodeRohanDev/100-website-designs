import Image from "next/image";
import Link from "next/link";

export default function Rooms() {
    const rooms = [
        {
            name: "Cozy Mountain Room",
            price: "$299",
            size: "350 sq ft",
            beds: "1 King or 2 Queens",
            view: "Forest View",
            amenities: ["Fireplace", "Mountain Decor", "Premium Bedding", "Coffee Maker"],
            image: "photo-1618773928121-c32242e63f39"
        },
        {
            name: "Mountain View Suite",
            price: "$449",
            size: "550 sq ft",
            beds: "1 King Bed",
            view: "Mountain View",
            amenities: ["Private Balcony", "Stone Fireplace", "Soaking Tub", "Mini Bar"],
            image: "photo-1566665797739-1674de7a421a"
        },
        {
            name: "Alpine Chalet",
            price: "$899",
            size: "1,200 sq ft",
            beds: "2 Bedrooms",
            view: "Panoramic Mountain View",
            amenities: ["Full Kitchen", "Living Room", "2 Bathrooms", "Private Hot Tub"],
            image: "photo-1629140727571-9b5c6f6267b4"
        },
        {
            name: "Summit Penthouse",
            price: "$1,599",
            size: "2,500 sq ft",
            beds: "3 Bedrooms",
            view: "360° Mountain Views",
            amenities: ["Gourmet Kitchen", "Wine Cellar", "Private Sauna", "Ski Storage"],
            image: "photo-1582719478250-c89cae4dc85b"
        }
    ];

    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-emerald-900">
                <Image src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=80" alt="Rooms" fill className="object-cover opacity-40" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Mountain Lodging</h1>
                        <p className="text-2xl">Rustic luxury in the heart of Aspen</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-stone-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="space-y-16">
                        {rooms.map((room, index) => (
                            <div key={index} className="bg-white rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                                    <div className="relative h-96">
                                        <Image src={`https://images.unsplash.com/${room.image}?w=800&q=80`} alt={room.name} fill className="object-cover" />
                                    </div>
                                    <div className="p-10">
                                        <h2 className="text-4xl font-bold mb-4 text-gray-900">{room.name}</h2>
                                        <p className="text-3xl text-amber-600 font-bold mb-6">From {room.price}/night</p>

                                        <div className="space-y-3 mb-6 text-gray-700">
                                            <p><strong className="text-emerald-700">Size:</strong> {room.size}</p>
                                            <p><strong className="text-emerald-700">Beds:</strong> {room.beds}</p>
                                            <p><strong className="text-emerald-700">View:</strong> {room.view}</p>
                                        </div>

                                        <div className="mb-8">
                                            <h3 className="font-bold text-xl mb-3 text-gray-900">Amenities</h3>
                                            <ul className="grid grid-cols-2 gap-2">
                                                {room.amenities.map((amenity, i) => (
                                                    <li key={i} className="flex items-center text-gray-700">
                                                        <span className="text-amber-600 mr-2">✓</span>
                                                        {amenity}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <Link href="/contact" className="inline-block bg-emerald-700 text-white px-8 py-3 font-bold rounded hover:bg-emerald-800 transition">
                                            BOOK NOW
                                        </Link>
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
