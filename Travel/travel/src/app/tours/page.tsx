import Link from "next/link";
import Image from "next/image";

export default function Tours() {
    const tours = [
        { img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80", title: "African Safari Adventure", days: "10 Days", price: "$5,999", difficulty: "Moderate" },
        { img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", title: "Alpine Expedition", days: "7 Days", price: "$4,499", difficulty: "Challenging" },
        { img: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80", title: "Amazon Rainforest Explorer", days: "12 Days", price: "$6,799", difficulty: "Moderate" },
        { img: "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=800&q=80", title: "Arctic Circle Adventure", days: "14 Days", price: "$8,999", difficulty: "Challenging" },
        { img: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80", title: "Maldives Paradise", days: "8 Days", price: "$7,499", difficulty: "Easy" },
        { img: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=80", title: "Iceland Ring Road", days: "9 Days", price: "$5,299", difficulty: "Moderate" }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="relative h-96 flex items-center">
                <Image
                    src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=80"
                    alt="Tours"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-slate-900/60"></div>
                <div className="relative z-10 max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-6xl font-bold text-white mb-4">Our Tours</h1>
                    <p className="text-2xl text-gray-200">Curated adventure experiences for every traveler</p>
                </div>
            </section>

            {/* Tours Grid */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {tours.map((tour, i) => (
                            <div key={i} className="bg-white rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition">
                                <div className="relative h-80">
                                    <Image
                                        src={tour.img}
                                        alt={tour.title}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="p-8">
                                    <h3 className="text-3xl font-bold mb-4 text-slate-900">{tour.title}</h3>
                                    <div className="grid grid-cols-3 gap-4 mb-6">
                                        <div>
                                            <p className="text-gray-600 text-sm">Duration</p>
                                            <p className="font-bold text-slate-900">{tour.days}</p>
                                        </div>
                                        <div>
                                            <p className="text-gray-600 text-sm">Difficulty</p>
                                            <p className="font-bold text-slate-900">{tour.difficulty}</p>
                                        </div>
                                        <div>
                                            <p className="text-gray-600 text-sm">From</p>
                                            <p className="font-bold text-amber-500 text-xl">{tour.price}</p>
                                        </div>
                                    </div>
                                    <Link href="/contact" className="block w-full bg-amber-500 text-slate-900 px-8 py-3 font-bold hover:bg-amber-600 transition text-center">
                                        BOOK NOW
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* What's Included */}
            <section className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-bold mb-4 text-slate-900">What's Included</h2>
                        <p className="text-xl text-gray-600">Every tour includes premium amenities</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { icon: "🏨", title: "Luxury Accommodation" },
                            { icon: "🍽️", title: "Gourmet Meals" },
                            { icon: "👥", title: "Expert Guides" },
                            { icon: "🚐", title: "Private Transport" }
                        ].map((item, i) => (
                            <div key={i} className="text-center p-6 bg-white rounded-lg shadow">
                                <div className="text-6xl mb-4">{item.icon}</div>
                                <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
