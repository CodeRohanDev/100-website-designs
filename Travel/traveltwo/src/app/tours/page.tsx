import Link from "next/link";
import Image from "next/image";

export default function Tours() {
    const tours = [
        { img: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&q=80", title: "Southeast Asia Loop", days: "21 Days", price: "$1,299", rating: "4.9" },
        { img: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80", title: "Inca Trail Adventure", days: "14 Days", price: "$999", rating: "4.8" },
        { img: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=80", title: "Iceland Ring Road", days: "10 Days", price: "$1,499", rating: "5.0" },
        { img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80", title: "New Zealand Explorer", days: "18 Days", price: "$1,799", rating: "4.9" },
        { img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", title: "Alpine Adventure", days: "12 Days", price: "$1,399", rating: "4.7" },
        { img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80", title: "African Safari", days: "15 Days", price: "$1,599", rating: "4.9" }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-orange-50">
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-extrabold mb-4 text-gray-900">🎒 Our Tours</h1>
                        <p className="text-2xl text-gray-600">Budget-friendly adventures for young travelers</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {tours.map((tour, i) => (
                            <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition">
                                <div className="relative h-64">
                                    <Image src={tour.img} alt={tour.title} fill className="object-cover" />
                                    <div className="absolute top-4 right-4 bg-white px-4 py-2 rounded-full font-bold text-gray-900">⭐ {tour.rating}</div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold mb-3 text-gray-900">{tour.title}</h3>
                                    <div className="flex justify-between items-center mb-4">
                                        <span className="text-gray-600">📅 {tour.days}</span>
                                        <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">{tour.price}</span>
                                    </div>
                                    <Link href="/contact" className="block w-full bg-gradient-to-r from-purple-600 to-orange-500 text-white px-6 py-3 rounded-full hover:shadow-lg transition text-center font-bold">
                                        Book Now
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
