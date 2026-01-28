import Link from "next/link";
import Image from "next/image";

export default function Services() {
    const services = [
        {
            category: "Organic Hair Services",
            description: "Transform your look with our natural hair services",
            items: [
                { name: "Women's Haircut & Style", price: "$65", duration: "60 min", desc: "Precision cut with organic styling products" },
                { name: "Men's Haircut", price: "$45", duration: "45 min", desc: "Classic or modern cuts with natural styling" },
                { name: "Organic Hair Coloring", price: "$120+", duration: "2-3 hrs", desc: "Plant-based color with natural toner" },
                { name: "Natural Highlights", price: "$150+", duration: "2-3 hrs", desc: "Eco-friendly foil highlights" },
                { name: "Organic Balayage", price: "$200+", duration: "3-4 hrs", desc: "Hand-painted with natural dyes" },
                { name: "Herbal Treatment", price: "$250+", duration: "3 hrs", desc: "Natural smoothing and nourishment" },
                { name: "Natural Extensions", price: "$400+", duration: "3-4 hrs", desc: "Ethically sourced hair extensions" },
                { name: "Bridal Styling", price: "$150+", duration: "2 hrs", desc: "Organic styling for your special day" }
            ]
        },
        {
            category: "Holistic Spa Services",
            description: "Rejuvenate naturally with our organic spa treatments",
            items: [
                { name: "Organic Facial", price: "$85", duration: "60 min", desc: "Plant-based deep cleansing" },
                { name: "Anti-Aging Natural Facial", price: "$120", duration: "75 min", desc: "Herbal collagen boost" },
                { name: "Herbal Massage", price: "$120", duration: "60 min", desc: "Therapeutic with essential oils" },
                { name: "Aromatherapy Massage", price: "$100", duration: "60 min", desc: "Pure essential oil relaxation" },
                { name: "Natural Body Scrub", price: "$95", duration: "45 min", desc: "Organic exfoliation treatment" },
                { name: "Essential Oil Therapy", price: "$110", duration: "60 min", desc: "Custom aromatherapy blend" },
                { name: "Hot Stone Massage", price: "$130", duration: "75 min", desc: "Natural heated stone therapy" },
                { name: "Eco Spa Package", price: "$250", duration: "3 hrs", desc: "Complete organic spa experience" }
            ]
        },
        {
            category: "Natural Nail Services",
            description: "Eco-friendly nail care from fingertips to toes",
            items: [
                { name: "Organic Manicure", price: "$35", duration: "30 min", desc: "Natural polish and care" },
                { name: "Plant-Based Gel Manicure", price: "$55", duration: "45 min", desc: "Eco-friendly gel polish" },
                { name: "Organic Spa Pedicure", price: "$50", duration: "60 min", desc: "Natural soak and treatment" },
                { name: "Eco Gel Pedicure", price: "$70", duration: "75 min", desc: "Organic spa pedicure with gel" },
                { name: "Natural Nail Art", price: "$5+", duration: "varies", desc: "Eco-friendly designs" },
                { name: "Natural Nail Enhancement", price: "$75", duration: "90 min", desc: "Plant-based nail strengthening" },
                { name: "Organic Nail Fill", price: "$50", duration: "60 min", desc: "Natural maintenance" },
                { name: "Nail Repair", price: "$10", duration: "15 min", desc: "Eco-friendly repair" }
            ]
        },
        {
            category: "Natural Special Treatments",
            description: "Advanced organic treatments for specific concerns",
            items: [
                { name: "Herbal Scalp Treatment", price: "$65", duration: "45 min", desc: "Natural deep cleansing" },
                { name: "Organic Hair Glossing", price: "$75", duration: "60 min", desc: "Plant-based shine treatment" },
                { name: "Natural Bond Treatment", price: "$45", duration: "30 min", desc: "Organic hair repair" },
                { name: "Organic Microdermabrasion", price: "$140", duration: "60 min", desc: "Natural skin resurfacing" },
                { name: "Herbal Peel", price: "$150", duration: "45 min", desc: "Plant-based exfoliation" },
                { name: "Natural Lash Enhancement", price: "$95", duration: "60 min", desc: "Organic lash lift & tint" },
                { name: "Organic Brow Shaping", price: "$25", duration: "20 min", desc: "Natural waxing" },
                { name: "Natural Makeup", price: "$75", duration: "60 min", desc: "Organic makeup application" }
            ]
        }
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=1920&q=80"
                    alt="Our services"
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#2D5016]/85 to-[#3a6020]/85"></div>
                <div className="relative z-10 text-center max-w-3xl px-4">
                    <h1 className="text-5xl font-bold text-[#FAF3E0] mb-4">Our Organic Services</h1>
                    <p className="text-xl text-[#FAF3E0]">Natural treatments tailored to your unique beauty needs</p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-20 bg-[#FAF3E0]">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="space-y-16">
                        {services.map((category, i) => (
                            <div key={i}>
                                <div className="text-center mb-8">
                                    <h2 className="text-4xl font-bold mb-3 text-[#2D5016]">{category.category}</h2>
                                    <p className="text-[#8B7355] text-lg">{category.description}</p>
                                </div>
                                <div className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-[#87A96B]">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {category.items.map((item, j) => (
                                            <div key={j} className="border-b border-[#87A96B] pb-4">
                                                <div className="flex justify-between items-start mb-2">
                                                    <div className="flex-1">
                                                        <h3 className="text-lg font-bold text-[#2D5016]">{item.name}</h3>
                                                        <p className="text-sm text-[#8B7355]">{item.desc}</p>
                                                        <p className="text-sm text-gray-500 mt-1">⏱ {item.duration}</p>
                                                    </div>
                                                    <span className="text-lg font-bold text-[#87A96B] ml-4">{item.price}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Service Packages */}
            <section className="py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-[#2D5016]">Organic Packages</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-[#FAF3E0] p-8 rounded-lg shadow-lg border-l-4 border-[#87A96B]">
                            <h3 className="text-2xl font-bold mb-4 text-[#2D5016]">Natural Bridal Package</h3>
                            <p className="text-3xl font-bold text-[#87A96B] mb-4">$450</p>
                            <ul className="space-y-2 text-[#8B7355] mb-6">
                                <li>✓ Organic hair trial session</li>
                                <li>✓ Natural wedding day styling</li>
                                <li>✓ Organic makeup application</li>
                                <li>✓ Eco manicure & pedicure</li>
                                <li>✓ Pre-wedding herbal facial</li>
                            </ul>
                            <Link href="/contact" className="block text-center bg-[#87A96B] text-[#2D5016] py-3 rounded-lg font-bold hover:bg-[#2D5016] hover:text-[#FAF3E0] transition">
                                Book Package
                            </Link>
                        </div>
                        <div className="bg-[#FAF3E0] p-8 rounded-lg shadow-lg border-l-4 border-[#87A96B]">
                            <h3 className="text-2xl font-bold mb-4 text-[#2D5016]">Holistic Spa Day</h3>
                            <p className="text-3xl font-bold text-[#87A96B] mb-4">$280</p>
                            <ul className="space-y-2 text-[#8B7355] mb-6">
                                <li>✓ 60-min herbal massage</li>
                                <li>✓ Organic signature facial</li>
                                <li>✓ Natural body scrub</li>
                                <li>✓ Eco spa pedicure</li>
                                <li>✓ Organic refreshments</li>
                            </ul>
                            <Link href="/contact" className="block text-center bg-[#87A96B] text-[#2D5016] py-3 rounded-lg font-bold hover:bg-[#2D5016] hover:text-[#FAF3E0] transition">
                                Book Package
                            </Link>
                        </div>
                        <div className="bg-[#FAF3E0] p-8 rounded-lg shadow-lg border-l-4 border-[#87A96B]">
                            <h3 className="text-2xl font-bold mb-4 text-[#2D5016]">Natural Transformation</h3>
                            <p className="text-3xl font-bold text-[#87A96B] mb-4">$350</p>
                            <ul className="space-y-2 text-[#8B7355] mb-6">
                                <li>✓ Organic haircut & color</li>
                                <li>✓ Herbal deep conditioning</li>
                                <li>✓ Natural facial treatment</li>
                                <li>✓ Eco gel manicure</li>
                                <li>✓ Organic makeup application</li>
                            </ul>
                            <Link href="/contact" className="block text-center bg-[#87A96B] text-[#2D5016] py-3 rounded-lg font-bold hover:bg-[#2D5016] hover:text-[#FAF3E0] transition">
                                Book Package
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Policies */}
            <section className="py-20 bg-[#FAF3E0]">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-[#2D5016]">Service Policies</h2>
                    <div className="space-y-6">
                        <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-[#87A96B]">
                            <h3 className="text-xl font-bold mb-3 text-[#2D5016]">Booking & Cancellation</h3>
                            <p className="text-[#8B7355]">We require 24-hour notice for cancellations or rescheduling. Late cancellations may be subject to a 50% service fee.</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-[#87A96B]">
                            <h3 className="text-xl font-bold mb-3 text-[#2D5016]">Organic Consultation</h3>
                            <p className="text-[#8B7355]">All color services include a complimentary consultation to ensure we achieve your desired results using natural products.</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-[#87A96B]">
                            <h3 className="text-xl font-bold mb-3 text-[#2D5016]">Natural Products</h3>
                            <p className="text-[#8B7355]">We use and retail 100% organic professional products. Ask your stylist for personalized natural product recommendations.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-[#2D5016] text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-[#FAF3E0] mb-6">Ready to Book Your Organic Service?</h2>
                    <p className="text-xl text-[#87A96B] mb-8">Contact us today to schedule your natural beauty appointment</p>
                    <Link href="/contact" className="bg-[#87A96B] text-[#2D5016] px-8 py-4 rounded-full text-lg font-bold hover:bg-[#FAF3E0] transition inline-block">
                        Book Now
                    </Link>
                </div>
            </section>
        </div>
    );
}
