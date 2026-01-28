import Image from "next/image";
import Link from "next/link";

export default function Rooms() {
    const rooms = [
        { name: "City View Room", price: "$399", size: "400 sq ft", beds: "1 King", view: "City View", amenities: ["Smart TV", "Mini Bar", "Work Desk", "WiFi"], image: "photo-1582719478250-c89cae4dc85b" },
        { name: "Skyline Suite", price: "$699", size: "750 sq ft", beds: "1 King", view: "Panoramic City", amenities: ["Living Room", "Smart Controls", "Espresso Machine", "Balcony"], image: "photo-1631049307264-da0ec9d70304" },
        { name: "Executive Suite", price: "$999", size: "1,100 sq ft", beds: "1 King + Sofa", view: "Lake & City", amenities: ["Dining Area", "2 Bathrooms", "Office Space", "Butler Service"], image: "photo-1566665797739-1674de7a421a" },
        { name: "Penthouse", price: "$1,999", size: "2,500 sq ft", beds: "2 Bedrooms", view: "360° Skyline", amenities: ["Private Terrace", "Full Kitchen", "Wine Cellar", "Personal Concierge"], image: "photo-1629140727571-9b5c6f6267b4" }
    ];

    return (
        <div className="min-h-screen pt-20 bg-gray-950">
            <section className="relative h-96 bg-gray-900">
                <Image src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80" alt="Rooms" fill className="object-cover opacity-30" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Modern Rooms</h1>
                        <p className="text-2xl">Contemporary luxury with skyline views</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-gray-950">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="space-y-16">
                        {rooms.map((room, index) => (
                            <div key={index} className="bg-gray-900 rounded-lg overflow-hidden shadow-2xl">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                                    <div className="relative h-96">
                                        <Image src={`https://images.unsplash.com/${room.image}?w=800&q=80`} alt={room.name} fill className="object-cover" />
                                    </div>
                                    <div className="p-10">
                                        <h2 className="text-4xl font-bold mb-4 text-white">{room.name}</h2>
                                        <p className="text-3xl text-blue-400 font-bold mb-6">From {room.price}/night</p>
                                        <div className="space-y-3 mb-6 text-gray-300">
                                            <p><strong className="text-blue-400">Size:</strong> {room.size}</p>
                                            <p><strong className="text-blue-400">Beds:</strong> {room.beds}</p>
                                            <p><strong className="text-blue-400">View:</strong> {room.view}</p>
                                        </div>
                                        <div className="mb-8">
                                            <h3 className="font-bold text-xl mb-3 text-white">Amenities</h3>
                                            <ul className="grid grid-cols-2 gap-2">
                                                {room.amenities.map((amenity, i) => (
                                                    <li key={i} className="flex items-center text-gray-300">
                                                        <span className="text-blue-400 mr-2">✓</span>
                                                        {amenity}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <Link href="/contact" className="inline-block bg-blue-500 text-white px-8 py-3 font-bold rounded hover:bg-blue-600 transition">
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
