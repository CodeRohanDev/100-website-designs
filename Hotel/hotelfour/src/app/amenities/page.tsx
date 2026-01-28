import Image from "next/image";
import Link from "next/link";

export default function Amenities() {
    const amenities = [
        {
            name: "Desert Botanical Spa",
            description: "Our signature spa features treatments using indigenous desert plants and minerals. Experience healing therapies inspired by ancient Southwestern traditions.",
            features: ["Hot Stone Massage", "Cactus Flower Facial", "Desert Clay Body Wrap", "Aromatherapy"],
            icon: "💆",
            image: "photo-1540555700478-4be289fbecef"
        },
        {
            name: "Yoga & Meditation",
            description: "Daily sunrise and sunset yoga sessions with panoramic desert views. Private meditation gardens and guided mindfulness practices.",
            features: ["Sunrise Yoga", "Sunset Meditation", "Private Sessions", "Meditation Gardens"],
            icon: "🧘",
            image: "photo-1506126613408-eca07ce68773"
        },
        {
            name: "Infinity Pool & Spa",
            description: "Multiple heated pools with desert mountain views. Hydrotherapy circuits and private cabanas for ultimate relaxation.",
            features: ["Infinity Pool", "Hot Tubs", "Hydrotherapy", "Private Cabanas"],
            icon: "🏊",
            image: "photo-1576013551627-0cc20b96c2a7"
        },
        {
            name: "Fitness & Wellness Center",
            description: "State-of-the-art fitness equipment, personal training, and wellness consultations. Holistic approach to physical health.",
            features: ["Modern Equipment", "Personal Training", "Wellness Coaching", "Group Classes"],
            icon: "💪",
            image: "photo-1534438327276-14e5300c3a48"
        },
        {
            name: "Desert Hiking & Biking",
            description: "Guided desert hikes and mountain biking trails. Explore the stunning Sonoran Desert landscape with expert naturalists.",
            features: ["Guided Hikes", "Mountain Biking", "Nature Tours", "Sunrise Excursions"],
            icon: "🥾",
            image: "photo-1551632811-561732d1e306"
        },
        {
            name: "Holistic Wellness Programs",
            description: "Customized wellness programs including nutrition counseling, stress management, and lifestyle coaching.",
            features: ["Nutrition Counseling", "Stress Management", "Life Coaching", "Detox Programs"],
            icon: "🌿",
            image: "photo-1544367567-0f2fcb009e0b"
        }
    ];

    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-orange-900">
                <Image src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1920&q=80" alt="Spa" fill className="object-cover opacity-40" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Spa & Wellness</h1>
                        <p className="text-2xl">Holistic healing in the desert</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-amber-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                        {amenities.map((amenity, index) => (
                            <div key={index} className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition">
                                <div className="relative h-64">
                                    <Image src={`https://images.unsplash.com/${amenity.image}?w=600&q=80`} alt={amenity.name} fill className="object-cover" />
                                    <div className="absolute top-4 left-4 bg-amber-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl">
                                        {amenity.icon}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold mb-3 text-gray-900">{amenity.name}</h3>
                                    <p className="text-gray-600 mb-4">{amenity.description}</p>
                                    <ul className="space-y-2">
                                        {amenity.features.map((feature, i) => (
                                            <li key={i} className="flex items-center text-gray-700">
                                                <span className="text-orange-600 mr-2">✓</span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-gradient-to-r from-orange-700 to-amber-600 text-white p-12 rounded-xl text-center">
                        <h2 className="text-4xl font-bold mb-4">Start Your Wellness Journey</h2>
                        <p className="text-xl mb-8">Customized wellness packages available</p>
                        <Link href="/contact" className="inline-block bg-white text-orange-700 px-10 py-4 text-lg font-bold rounded-full hover:shadow-2xl transition">
                            BOOK WELLNESS RETREAT
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
