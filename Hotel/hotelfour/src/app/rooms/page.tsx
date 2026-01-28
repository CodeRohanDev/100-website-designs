import Image from "next/image";
import Link from "next/link";

export default function Rooms() {
    const rooms = [
        {
            name: "Desert View Room",
            price: "$349",
            size: "400 sq ft",
            beds: "1 King or 2 Queens",
            view: "Desert Landscape",
            amenities: ["Private Patio", "Southwestern Decor", "Aromatherapy", "Yoga Mat"],
            image: "photo-1590490360182-c33d57733427"
        },
        {
            name: "Cactus Garden Suite",
            price: "$549",
            size: "650 sq ft",
            beds: "1 King Bed",
            view: "Garden & Mountain View",
            amenities: ["Soaking Tub", "Meditation Space", "Balcony", "Wellness Minibar"],
            image: "photo-1578683010236-d716f9a3f461"
        },
        {
            name: "Spa Villa",
            price: "$899",
            size: "1,100 sq ft",
            beds: "1 King + Living Area",
            view: "Panoramic Desert View",
            amenities: ["Private Plunge Pool", "Outdoor Shower", "Spa Treatment Room", "Fireplace"],
            image: "photo-1582719478250-c89cae4dc85b"
        },
        {
            name: "Wellness Retreat Suite",
            price: "$1,399",
            size: "2,000 sq ft",
            beds: "2 Bedrooms",
            view: "360° Desert & Mountain Views",
            amenities: ["Private Spa", "Meditation Garden", "Full Kitchen", "Infinity Pool"],
            image: "photo-1631049307264-da0ec9d70304"
        }
    ];

    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-orange-900">
                <Image src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=80" alt="Rooms" fill className="object-cover opacity-40" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Desert Accommodations</h1>
                        <p className="text-2xl">Tranquil spaces designed for wellness</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-amber-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="space-y-16">
                        {rooms.map((room, index) => (
                            <div key={index} className="bg-white rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                                    <div className="relative h-96">
                                        <Image src={`https://images.unsplash.com/${room.image}?w=800&q=80`} alt={room.name} fill className="object-cover" />
                                    </div>
                                    <div className="p-10">
                                        <h2 className="text-4xl font-bold mb-4 text-gray-900">{room.name}</h2>
                                        <p className="text-3xl text-amber-600 font-bold mb-6">From {room.price}/night</p>

                                        <div className="space-y-3 mb-6 text-gray-700">
                                            <p><strong className="text-orange-700">Size:</strong> {room.size}</p>
                                            <p><strong className="text-orange-700">Beds:</strong> {room.beds}</p>
                                            <p><strong className="text-orange-700">View:</strong> {room.view}</p>
                                        </div>

                                        <div className="mb-8">
                                            <h3 className="font-bold text-xl mb-3 text-gray-900">Wellness Amenities</h3>
                                            <ul className="grid grid-cols-2 gap-2">
                                                {room.amenities.map((amenity, i) => (
                                                    <li key={i} className="flex items-center text-gray-700">
                                                        <span className="text-amber-500 mr-2">✓</span>
                                                        {amenity}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <Link href="/contact" className="inline-block bg-orange-700 text-white px-8 py-3 font-bold rounded-full hover:bg-orange-800 transition">
                                            RESERVE NOW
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
