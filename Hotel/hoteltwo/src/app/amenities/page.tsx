import Link from "next/link";

export default function Amenities() {
    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 flex items-center bg-gradient-to-r from-cyan-600 to-orange-500">
                <div className="max-w-7xl mx-auto px-4 text-white">
                    <h1 className="text-6xl font-bold mb-4">Activities & Amenities</h1>
                    <p className="text-2xl">Endless fun in the sun</p>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            { title: "Beach Activities", desc: "Snorkeling, kayaking, paddleboarding, and beach volleyball", features: ["Equipment rental", "Guided tours", "Beach chairs", "Umbrellas"], icon: "🏖️" },
                            { title: "Swimming Pools", desc: "Three pools including infinity pool, family pool, and adults-only pool", features: ["Heated pools", "Poolside service", "Cabanas", "Hot tubs"], icon: "🏊" },
                            { title: "Fitness & Wellness", desc: "State-of-the-art gym and daily yoga classes on the beach", features: ["24/7 gym access", "Personal trainers", "Yoga classes", "Meditation"], icon: "🧘" },
                            { title: "Water Sports", desc: "Jet skiing, parasailing, and boat tours available", features: ["Equipment rental", "Certified instructors", "Safety gear", "Group activities"], icon: "🚤" },
                            { title: "Kids Club", desc: "Supervised activities and entertainment for children", features: ["Ages 4-12", "Daily programs", "Arts & crafts", "Pool games"], icon: "👶" },
                            { title: "Spa Services", desc: "Relaxing treatments and massages", features: ["Massage therapy", "Facials", "Body treatments", "Couples packages"], icon: "💆" }
                        ].map((amenity, i) => (
                            <div key={i} className="bg-gradient-to-br from-cyan-50 to-orange-50 p-8 rounded-2xl">
                                <div className="text-6xl mb-4">{amenity.icon}</div>
                                <h2 className="text-3xl font-bold mb-4 text-gray-900">{amenity.title}</h2>
                                <p className="text-gray-700 mb-6">{amenity.desc}</p>
                                <ul className="space-y-2">
                                    {amenity.features.map((feature, j) => (
                                        <li key={j} className="flex items-center text-gray-700">
                                            <span className="text-cyan-600 mr-2">✓</span> {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
