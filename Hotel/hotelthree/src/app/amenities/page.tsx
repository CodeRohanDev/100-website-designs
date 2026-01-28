import Image from "next/image";
import Link from "next/link";

export default function Amenities() {
    const amenities = [
        {
            name: "Ski-In/Ski-Out Access",
            description: "Direct access to Aspen Mountain's premier slopes. Store your equipment in our heated ski lockers and hit the slopes within minutes.",
            features: ["Ski Valet Service", "Equipment Rental", "Heated Boot Dryers", "Slope-Side Access"],
            icon: "⛷️",
            image: "photo-1551698618-1dfe5d97d256"
        },
        {
            name: "Mountain Spa & Wellness",
            description: "Rejuvenate your body and mind after a day on the slopes. Our full-service spa offers treatments inspired by alpine traditions.",
            features: ["Hot Stone Massage", "Alpine Facials", "Sauna & Steam Room", "Outdoor Hot Tubs"],
            icon: "🧖",
            image: "photo-1540555700478-4be289fbecef"
        },
        {
            name: "Fitness Center",
            description: "State-of-the-art fitness facility with mountain views. Stay active with our modern equipment and daily yoga classes.",
            features: ["Cardio Equipment", "Free Weights", "Yoga Studio", "Personal Training"],
            icon: "💪",
            image: "photo-1534438327276-14e5300c3a48"
        },
        {
            name: "Heated Pool & Hot Tubs",
            description: "Relax in our heated outdoor pool and hot tubs surrounded by snow-capped peaks. Open year-round with stunning mountain views.",
            features: ["Heated Outdoor Pool", "Multiple Hot Tubs", "Poolside Service", "Mountain Views"],
            icon: "🏊",
            image: "photo-1576013551627-0cc20b96c2a7"
        },
        {
            name: "Kids Adventure Club",
            description: "Supervised activities for children ages 4-12. From snow play to crafts, we keep young adventurers entertained.",
            features: ["Snow Activities", "Indoor Games", "Arts & Crafts", "Movie Nights"],
            icon: "👨‍👩‍👧‍👦",
            image: "photo-1503454537195-1dcabb73ffb9"
        },
        {
            name: "Concierge Services",
            description: "Our expert concierge team helps plan your perfect mountain getaway, from lift tickets to dinner reservations.",
            features: ["Activity Planning", "Restaurant Reservations", "Transportation", "Local Expertise"],
            icon: "🎯",
            image: "photo-1556742049-0cfed4f6a45d"
        }
    ];

    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-emerald-900">
                <Image src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=80" alt="Amenities" fill className="object-cover opacity-40" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Resort Amenities</h1>
                        <p className="text-2xl">Everything you need for the perfect mountain escape</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-stone-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                        {amenities.map((amenity, index) => (
                            <div key={index} className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition">
                                <div className="relative h-64">
                                    <Image src={`https://images.unsplash.com/${amenity.image}?w=600&q=80`} alt={amenity.name} fill className="object-cover" />
                                    <div className="absolute top-4 left-4 bg-amber-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl">
                                        {amenity.icon}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold mb-3 text-gray-900">{amenity.name}</h3>
                                    <p className="text-gray-600 mb-4">{amenity.description}</p>
                                    <ul className="space-y-2">
                                        {amenity.features.map((feature, i) => (
                                            <li key={i} className="flex items-center text-gray-700">
                                                <span className="text-emerald-600 mr-2">✓</span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-emerald-900 text-white p-12 rounded-lg text-center">
                        <h2 className="text-4xl font-bold mb-4">Ready to Experience Alpine Luxury?</h2>
                        <p className="text-xl mb-8">Book your mountain retreat today</p>
                        <Link href="/contact" className="inline-block bg-amber-600 text-white px-10 py-4 text-lg font-bold rounded hover:bg-amber-700 transition">
                            BOOK NOW
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
