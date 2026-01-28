import Link from "next/link";
import Image from "next/image";

export default function Tours() {
    const programs = [
        { img: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&q=80", title: "Bali Digital Nomad", duration: "1 Month", price: "$1,499" },
        { img: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80", title: "Lisbon Remote Work", duration: "3 Months", price: "$3,999" },
        { img: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80", title: "Medellín Coworking", duration: "2 Months", price: "$2,799" },
        { img: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=80", title: "Reykjavik Tech Hub", duration: "1 Month", price: "$1,999" },
        { img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", title: "Chiang Mai Startup", duration: "2 Months", price: "$1,899" },
        { img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80", title: "Barcelona Creative", duration: "3 Months", price: "$4,299" }
    ];

    return (
        <div className="min-h-screen bg-white">
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h1 className="text-6xl font-extrabold mb-4 text-gray-900">Remote Work Programs</h1>
                        <p className="text-2xl text-gray-600">Flexible durations for every lifestyle</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {programs.map((program, i) => (
                            <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition">
                                <div className="relative h-64">
                                    <Image src={program.img} alt={program.title} fill className="object-cover" />
                                </div>
                                <div className="p-8">
                                    <h3 className="text-3xl font-bold mb-4 text-gray-900">{program.title}</h3>
                                    <div className="flex justify-between items-center mb-6">
                                        <span className="text-gray-600">⏱️ {program.duration}</span>
                                        <span className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">{program.price}</span>
                                    </div>
                                    <Link href="/contact" className="block w-full bg-gradient-to-r from-indigo-600 to-pink-600 text-white px-6 py-3 rounded-full hover:shadow-lg transition text-center font-bold">
                                        Apply Now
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
