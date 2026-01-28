import Link from "next/link";
import Image from "next/image";

export default function Services() {
    const services = [
        {
            category: "Hair Services",
            description: "Transform your look with our expert hair services",
            items: [
                { name: "Women's Haircut & Style", price: "$65", duration: "60 min", desc: "Precision cut with blow-dry styling" },
                { name: "Men's Haircut", price: "$45", duration: "45 min", desc: "Classic or modern cuts with styling" },
                { name: "Hair Coloring (Full)", price: "$120+", duration: "2-3 hrs", desc: "All-over color with toner" },
                { name: "Highlights (Partial)", price: "$150+", duration: "2-3 hrs", desc: "Foil highlights with toner" },
                { name: "Balayage", price: "$200+", duration: "3-4 hrs", desc: "Hand-painted highlights" },
                { name: "Keratin Treatment", price: "$250+", duration: "3 hrs", desc: "Smoothing and frizz control" },
                { name: "Hair Extensions", price: "$400+", duration: "3-4 hrs", desc: "Tape-in or clip-in extensions" },
                { name: "Bridal Styling", price: "$150+", duration: "2 hrs", desc: "Updo or down style with trial" }
            ]
        },
        {
            category: "Spa Services",
            description: "Rejuvenate your body and mind with our spa treatments",
            items: [
                { name: "Signature Facial", price: "$85", duration: "60 min", desc: "Deep cleansing and hydration" },
                { name: "Anti-Aging Facial", price: "$120", duration: "75 min", desc: "Collagen boost and firming" },
                { name: "Deep Tissue Massage", price: "$120", duration: "60 min", desc: "Therapeutic muscle relief" },
                { name: "Swedish Massage", price: "$100", duration: "60 min", desc: "Relaxation and stress relief" },
                { name: "Body Scrub", price: "$95", duration: "45 min", desc: "Exfoliation and moisturizing" },
                { name: "Aromatherapy", price: "$110", duration: "60 min", desc: "Essential oil massage" },
                { name: "Hot Stone Massage", price: "$130", duration: "75 min", desc: "Heated stone therapy" },
                { name: "Spa Package", price: "$250", duration: "3 hrs", desc: "Facial, massage, and body treatment" }
            ]
        },
        {
            category: "Nail Services",
            description: "Perfect your look from fingertips to toes",
            items: [
                { name: "Classic Manicure", price: "$35", duration: "30 min", desc: "Shape, buff, and polish" },
                { name: "Gel Manicure", price: "$55", duration: "45 min", desc: "Long-lasting gel polish" },
                { name: "Spa Pedicure", price: "$50", duration: "60 min", desc: "Soak, scrub, and polish" },
                { name: "Gel Pedicure", price: "$70", duration: "75 min", desc: "Spa pedicure with gel polish" },
                { name: "Nail Art (per nail)", price: "$5+", duration: "varies", desc: "Custom designs and embellishments" },
                { name: "Acrylic Full Set", price: "$75", duration: "90 min", desc: "Full acrylic nail application" },
                { name: "Acrylic Fill", price: "$50", duration: "60 min", desc: "Maintenance and fill" },
                { name: "Nail Repair", price: "$10", duration: "15 min", desc: "Single nail fix" }
            ]
        },
        {
            category: "Special Treatments",
            description: "Advanced treatments for specific concerns",
            items: [
                { name: "Scalp Treatment", price: "$65", duration: "45 min", desc: "Deep cleansing and nourishment" },
                { name: "Hair Glossing", price: "$75", duration: "60 min", desc: "Shine and color enhancement" },
                { name: "Olaplex Treatment", price: "$45", duration: "30 min", desc: "Bond building and repair" },
                { name: "Microdermabrasion", price: "$140", duration: "60 min", desc: "Skin resurfacing treatment" },
                { name: "Chemical Peel", price: "$150", duration: "45 min", desc: "Exfoliation and renewal" },
                { name: "Lash Lift & Tint", price: "$95", duration: "60 min", desc: "Natural lash enhancement" },
                { name: "Eyebrow Shaping", price: "$25", duration: "20 min", desc: "Waxing and shaping" },
                { name: "Makeup Application", price: "$75", duration: "60 min", desc: "Professional makeup" }
            ]
        }
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1562322140-8baeececf3df?w=1920&q=80"
                    alt="Our services"
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#FF69B4]/80 to-[#FFB6C1]/80"></div>
                <div className="relative z-10 text-center max-w-3xl px-4">
                    <h1 className="text-5xl font-bold text-white mb-4">Our Services</h1>
                    <p className="text-xl text-white">Premium treatments tailored to your unique beauty needs</p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-20 bg-[#FFF0F5]">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="space-y-16">
                        {services.map((category, i) => (
                            <div key={i}>
                                <div className="text-center mb-8">
                                    <h2 className="text-4xl font-bold mb-3 text-[#FF69B4]">{category.category}</h2>
                                    <p className="text-gray-600 text-lg">{category.description}</p>
                                </div>
                                <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-[#FFB6C1]">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {category.items.map((item, j) => (
                                            <div key={j} className="border-b border-[#FFB6C1] pb-4">
                                                <div className="flex justify-between items-start mb-2">
                                                    <div className="flex-1">
                                                        <h3 className="text-lg font-bold text-[#2C2C2C]">{item.name}</h3>
                                                        <p className="text-sm text-gray-600">{item.desc}</p>
                                                        <p className="text-sm text-gray-500 mt-1">⏱ {item.duration}</p>
                                                    </div>
                                                    <span className="text-lg font-bold text-[#FF69B4] ml-4">{item.price}</span>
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
                    <h2 className="text-4xl font-bold text-center mb-12 text-[#FF69B4]">Special Packages</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-[#FFF0F5] p-8 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                            <h3 className="text-2xl font-bold mb-4 text-[#FF69B4]">Bridal Package</h3>
                            <p className="text-3xl font-bold text-[#FF69B4] mb-4">$450</p>
                            <ul className="space-y-2 text-gray-700 mb-6">
                                <li>✓ Hair trial session</li>
                                <li>✓ Wedding day styling</li>
                                <li>✓ Makeup application</li>
                                <li>✓ Manicure & pedicure</li>
                                <li>✓ Pre-wedding facial</li>
                            </ul>
                            <Link href="/contact" className="block text-center bg-[#FF69B4] text-white py-3 rounded-full font-bold hover:bg-[#FF1493] transition">
                                Book Package
                            </Link>
                        </div>
                        <div className="bg-[#FFF0F5] p-8 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                            <h3 className="text-2xl font-bold mb-4 text-[#FF69B4]">Spa Day</h3>
                            <p className="text-3xl font-bold text-[#FF69B4] mb-4">$280</p>
                            <ul className="space-y-2 text-gray-700 mb-6">
                                <li>✓ 60-min massage</li>
                                <li>✓ Signature facial</li>
                                <li>✓ Body scrub</li>
                                <li>✓ Spa pedicure</li>
                                <li>✓ Light refreshments</li>
                            </ul>
                            <Link href="/contact" className="block text-center bg-[#FF69B4] text-white py-3 rounded-full font-bold hover:bg-[#FF1493] transition">
                                Book Package
                            </Link>
                        </div>
                        <div className="bg-[#FFF0F5] p-8 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                            <h3 className="text-2xl font-bold mb-4 text-[#FF69B4]">Total Transformation</h3>
                            <p className="text-3xl font-bold text-[#FF69B4] mb-4">$350</p>
                            <ul className="space-y-2 text-gray-700 mb-6">
                                <li>✓ Haircut & color</li>
                                <li>✓ Deep conditioning</li>
                                <li>✓ Facial treatment</li>
                                <li>✓ Gel manicure</li>
                                <li>✓ Makeup application</li>
                            </ul>
                            <Link href="/contact" className="block text-center bg-[#FF69B4] text-white py-3 rounded-full font-bold hover:bg-[#FF1493] transition">
                                Book Package
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Policies */}
            <section className="py-20 bg-[#FFF0F5]">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center mb-12 text-[#FF69B4]">Service Policies</h2>
                    <div className="space-y-6">
                        <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                            <h3 className="text-xl font-bold mb-3 text-[#FF69B4]">Booking & Cancellation</h3>
                            <p className="text-gray-700">We require 24-hour notice for cancellations or rescheduling. Late cancellations may be subject to a 50% service fee.</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                            <h3 className="text-xl font-bold mb-3 text-[#FF69B4]">Consultation</h3>
                            <p className="text-gray-700">All color services include a complimentary consultation to ensure we achieve your desired results.</p>
                        </div>
                        <div className="bg-white p-6 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                            <h3 className="text-xl font-bold mb-3 text-[#FF69B4]">Products</h3>
                            <p className="text-gray-700">We use and retail premium professional products. Ask your stylist for personalized product recommendations.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-gradient-to-r from-[#FF69B4] to-[#FFB6C1] text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-white mb-6">Ready to Book Your Service?</h2>
                    <p className="text-xl text-white mb-8">Contact us today to schedule your appointment</p>
                    <Link href="/contact" className="bg-white text-[#FF69B4] px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition inline-block shadow-lg">
                        Book Now
                    </Link>
                </div>
            </section>
        </div>
    );
}
