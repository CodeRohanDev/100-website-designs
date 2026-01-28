import Image from "next/image";
import Link from "next/link";

export default function Rooms() {
    const rooms = [
        { name: "Heritage Room", price: "$449", size: "350 sq ft", beds: "1 Queen", view: "Garden View", amenities: ["Period Furnishings", "Marble Bathroom", "Antique Decor", "Luxury Linens"], image: "photo-1590490360182-c33d57733427" },
        { name: "Victorian Suite", price: "$799", size: "700 sq ft", beds: "1 King", view: "City View", amenities: ["Sitting Area", "Clawfoot Tub", "Fireplace", "Original Moldings"], image: "photo-1582719478250-c89cae4dc85b" },
        { name: "Presidential Suite", price: "$1,299", size: "1,200 sq ft", beds: "1 King + Parlor", view: "Boston Common", amenities: ["Grand Piano", "Library", "Dining Room", "Butler Service"], image: "photo-1631049307264-da0ec9d70304" },
        { name: "Manor Penthouse", price: "$2,499", size: "2,000 sq ft", beds: "2 Bedrooms", view: "Panoramic City", amenities: ["Private Terrace", "Wine Cellar", "Full Kitchen", "Personal Concierge"], image: "photo-1629140727571-9b5c6f6267b4" }
    ];

    return (
        <div className="min-h-screen pt-20 bg-amber-50">
            <section className="relative h-96 bg-red-950">
                <Image src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1920&q=80" alt="Rooms" fill className="object-cover opacity-40" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Historic Rooms</h1>
                        <p className="text-2xl">Victorian elegance and modern comfort</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-amber-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="space-y-16">
                        {rooms.map((room, index) => (
                            <div key={index} className="bg-white rounded-lg overflow-hidden shadow-xl border-2 border-amber-200">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                                    <div className="relative h-96">
                                        <Image src={`https://images.unsplash.com/${room.image}?w=800&q=80`} alt={room.name} fill className="object-cover" />
                                    </div>
                                    <div className="p-10">
                                        <h2 className="text-4xl font-bold mb-4 text-gray-900">{room.name}</h2>
                                        <p className="text-3xl text-amber-600 font-bold mb-6">From {room.price}/night</p>
                                        <div className="space-y-3 mb-6 text-gray-700">
                                            <p><strong className="text-red-800">Size:</strong> {room.size}</p>
                                            <p><strong className="text-red-800">Beds:</strong> {room.beds}</p>
                                            <p><strong className="text-red-800">View:</strong> {room.view}</p>
                                        </div>
                                        <div className="mb-8">
                                            <h3 className="font-bold text-xl mb-3 text-gray-900">Amenities</h3>
                                            <ul className="grid grid-cols-2 gap-2">
                                                {room.amenities.map((amenity, i) => (
                                                    <li key={i} className="flex items-center text-gray-700">
                                                        <span className="text-amber-500 mr-2">✓</span>
                                                        {amenity}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <Link href="/contact" className="inline-block bg-amber-500 text-red-950 px-8 py-3 font-bold rounded hover:bg-amber-400 transition">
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
