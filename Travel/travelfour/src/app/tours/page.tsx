import Link from "next/link";
import Image from "next/image";

export default function Tours() {
    const cruises = [
        { img: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80", title: "Caribbean Paradise", nights: "7 Nights", from: "$2,999" },
        { img: "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=800&q=80", title: "Mediterranean Splendor", nights: "10 Nights", from: "$4,499" },
        { img: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=80", title: "Northern Lights Voyage", nights: "12 Nights", from: "$5,999" },
        { img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80", title: "Asian Discovery", nights: "14 Nights", from: "$6,499" },
        { img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", title: "Alaska Adventure", nights: "8 Nights", from: "$3,999" },
        { img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80", title: "South Pacific Dream", nights: "16 Nights", from: "$7,999" }
    ];

    return (
        <div className="min-h-screen bg-slate-50">
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-bold mb-4 text-blue-950">Luxury Cruises</h1>
                        <p className="text-2xl text-gray-600">Unforgettable voyages to extraordinary destinations</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {cruises.map((cruise, i) => (
                            <div key={i} className="bg-white rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition">
                                <div className="relative h-80">
                                    <Image src={cruise.img} alt={cruise.title} fill className="object-cover" />
                                </div>
                                <div className="p-8">
                                    <h3 className="text-3xl font-bold mb-4 text-blue-950">{cruise.title}</h3>
                                    <div className="flex justify-between items-center mb-6">
                                        <span className="text-gray-600 text-lg">⚓ {cruise.nights}</span>
                                        <span className="text-3xl font-bold text-cyan-600">{cruise.from}</span>
                                    </div>
                                    <Link href="/contact" className="block w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 font-bold hover:shadow-lg transition text-center">
                                        BOOK CRUISE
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
