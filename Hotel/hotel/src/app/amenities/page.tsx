import Link from "next/link";
import Image from "next/image";

export default function Amenities() {
    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 flex items-center bg-gradient-to-r from-slate-900 to-slate-700">
                <div className="max-w-7xl mx-auto px-4 text-white">
                    <h1 className="text-6xl font-bold mb-4">Amenities</h1>
                    <p className="text-2xl">World-class facilities and services</p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {[
                            {
                                title: "Luxury Spa",
                                desc: "Indulge in rejuvenating treatments at our award-winning spa. From massages to facials, our expert therapists provide personalized wellness experiences.",
                                features: ["Massage therapy", "Facial treatments", "Body wraps", "Couples suites"],
                                img: "photo-1540555700478-4be289fbecef"
                            },
                            {
                                title: "Rooftop Pool",
                                desc: "Take a dip in our heated infinity pool with breathtaking skyline views. Surrounded by comfortable loungers and cabanas.",
                                features: ["Heated year-round", "Poolside service", "Private cabanas", "Towel service"],
                                img: "photo-1576013551627-0cc20b96c2a7"
                            },
                            {
                                title: "Fitness Center",
                                desc: "Stay active in our state-of-the-art fitness facility equipped with the latest cardio and strength training equipment.",
                                features: ["24/7 access", "Personal trainers", "Yoga classes", "Premium equipment"],
                                img: "photo-1534438327276-14e5300c3a48"
                            },
                            {
                                title: "Business Center",
                                desc: "Fully equipped business center with high-speed internet, printing services, and private meeting rooms.",
                                features: ["Meeting rooms", "Video conferencing", "Secretarial services", "24/7 access"],
                                img: "photo-1497366216548-37526070297c"
                            },
                            {
                                title: "Concierge Services",
                                desc: "Our dedicated concierge team is available 24/7 to assist with reservations, tickets, transportation, and personalized recommendations.",
                                features: ["Restaurant reservations", "Theater tickets", "Transportation", "Tour bookings"],
                                img: "photo-1556745753-b2904692b3cd"
                            },
                            {
                                title: "Valet Parking",
                                desc: "Complimentary valet parking for all guests with secure underground parking facility.",
                                features: ["24/7 valet service", "Secure parking", "Car wash available", "EV charging"],
                                img: "photo-1590674899484-d5640e854abe"
                            }
                        ].map((amenity, i) => (
                            <div key={i} className="bg-slate-50 p-8 border-l-4 border-amber-600">
                                <h2 className="text-3xl font-bold mb-4 text-gray-900">{amenity.title}</h2>
                                <p className="text-gray-700 mb-6 leading-relaxed">{amenity.desc}</p>
                                <ul className="space-y-2">
                                    {amenity.features.map((feature, j) => (
                                        <li key={j} className="flex items-center text-gray-700">
                                            <span className="text-amber-600 mr-2">✓</span> {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="py-20 bg-amber-600 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-5xl font-bold mb-6">Experience Luxury</h2>
                    <p className="text-2xl mb-10">Book your stay and enjoy all our amenities</p>
                    <Link href="/contact" className="inline-block bg-white text-amber-600 px-12 py-4 text-lg font-bold hover:bg-gray-100 transition">BOOK NOW</Link>
                </div>
            </section>
        </div>
    );
}
