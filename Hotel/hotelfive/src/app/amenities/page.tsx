import Image from "next/image";
import Link from "next/link";

export default function Amenities() {
    const amenities = [
        { name: "Rooftop Pool & Lounge", description: "Heated infinity pool on the 45th floor with panoramic city views. Poolside service and private cabanas available.", features: ["Infinity Pool", "Hot Tub", "Cabanas", "Pool Bar"], icon: "🏊", image: "photo-1576013551627-0cc20b96c2a7" },
        { name: "State-of-the-Art Fitness", description: "24/7 fitness center with latest equipment, personal trainers, and group classes overlooking the city.", features: ["Modern Equipment", "Personal Training", "Yoga Classes", "City Views"], icon: "💪", image: "photo-1534438327276-14e5300c3a48" },
        { name: "Business Center", description: "Fully equipped business center with meeting rooms, high-speed internet, and professional services.", features: ["Meeting Rooms", "High-Speed WiFi", "Printing Services", "Video Conferencing"], icon: "💼", image: "photo-1497366216548-37526070297c" },
        { name: "Spa & Wellness", description: "Urban spa offering massages, facials, and body treatments designed for the modern traveler.", features: ["Massage Therapy", "Facials", "Body Treatments", "Relaxation Lounge"], icon: "💆", image: "photo-1540555700478-4be289fbecef" },
        { name: "Valet & Concierge", description: "24/7 valet parking and concierge services to handle all your needs during your stay.", features: ["Valet Parking", "Concierge", "Car Service", "Tour Booking"], icon: "🚗", image: "photo-1556742049-0cfed4f6a45d" },
        { name: "Smart Technology", description: "Voice-controlled rooms, mobile check-in, and digital concierge for seamless modern hospitality.", features: ["Voice Control", "Mobile Key", "Smart TV", "Digital Services"], icon: "🤖", image: "photo-1558002038-1055907df827" }
    ];

    return (
        <div className="min-h-screen pt-20 bg-gray-950">
            <section className="relative h-96 bg-gray-900">
                <Image src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80" alt="Amenities" fill className="object-cover opacity-30" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Premium Amenities</h1>
                        <p className="text-2xl">Modern conveniences for the urban traveler</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-gray-950">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                        {amenities.map((amenity, index) => (
                            <div key={index} className="bg-gray-900 rounded-lg overflow-hidden shadow-2xl hover:shadow-blue-500/50 transition">
                                <div className="relative h-64">
                                    <Image src={`https://images.unsplash.com/${amenity.image}?w=600&q=80`} alt={amenity.name} fill className="object-cover" />
                                    <div className="absolute top-4 left-4 bg-blue-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl">
                                        {amenity.icon}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold mb-3 text-white">{amenity.name}</h3>
                                    <p className="text-gray-400 mb-4">{amenity.description}</p>
                                    <ul className="space-y-2">
                                        {amenity.features.map((feature, i) => (
                                            <li key={i} className="flex items-center text-gray-300">
                                                <span className="text-blue-400 mr-2">✓</span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-blue-600 text-white p-12 rounded-lg text-center">
                        <h2 className="text-4xl font-bold mb-4">Experience Modern Luxury</h2>
                        <p className="text-xl mb-8">Book your urban escape today</p>
                        <Link href="/contact" className="inline-block bg-white text-blue-600 px-10 py-4 text-lg font-bold rounded hover:bg-gray-100 transition">BOOK NOW</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
