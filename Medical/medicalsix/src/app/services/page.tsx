import Image from "next/image";
import Link from "next/link";

export default function Services() {
    const services = [
        { name: "Medical Dermatology", description: "Treatment for acne, eczema, psoriasis, rosacea, and other skin conditions with evidence-based medical care.", icon: "🩺", image: "photo-1576091160399-112ba8d25d1d" },
        { name: "Skin Cancer Screening", description: "Comprehensive skin exams, mole checks, and early detection of melanoma and other skin cancers.", icon: "🔍", image: "photo-1579154204601-01588f351e67" },
        { name: "Cosmetic Injectables", description: "Botox, dermal fillers, and other injectable treatments for wrinkle reduction and facial rejuvenation.", icon: "💉", image: "photo-1516975080664-ed2fc6a32937" },
        { name: "Laser Treatments", description: "Advanced laser therapy for hair removal, skin resurfacing, pigmentation, and vascular lesions.", icon: "⚡", image: "photo-1570172619644-dfd03ed5d881" },
        { name: "Chemical Peels & Facials", description: "Professional-grade peels and medical facials for skin rejuvenation and texture improvement.", icon: "🌟", image: "photo-1560750588-73207b1ef5b8" },
        { name: "Body Contouring", description: "Non-surgical fat reduction and skin tightening treatments for body sculpting.", icon: "💎", image: "photo-1551076805-e1869033e561" }
    ];

    return (
        <div className="min-h-screen pt-20">
            <section className="relative h-96 bg-gradient-to-r from-emerald-600 to-orange-600">
                <Image src="https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=1920&q=80" alt="Services" fill className="object-cover opacity-20" />
                <div className="relative z-10 h-full flex items-center">
                    <div className="max-w-7xl mx-auto px-4 text-white">
                        <h1 className="text-6xl font-bold mb-4">Dermatology Services</h1>
                        <p className="text-2xl">Medical & cosmetic skin care</p>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {services.map((service, index) => (
                            <div key={index} className="bg-gradient-to-br from-emerald-50 to-orange-50 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition">
                                <div className="relative h-64">
                                    <Image src={`https://images.unsplash.com/${service.image}?w=800&q=80`} alt={service.name} fill className="object-cover" />
                                    <div className="absolute top-4 left-4 bg-gradient-to-r from-emerald-500 to-orange-500 text-white w-16 h-16 rounded-full flex items-center justify-center text-3xl shadow-lg">
                                        {service.icon}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold mb-3 text-gray-900">{service.name}</h3>
                                    <p className="text-gray-600">{service.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 text-center bg-gradient-to-r from-emerald-600 to-orange-600 text-white p-12 rounded-xl">
                        <h2 className="text-4xl font-bold mb-4">Transform Your Skin</h2>
                        <p className="text-xl mb-8">Schedule your consultation today</p>
                        <Link href="/contact" className="inline-block bg-white text-emerald-600 px-10 py-4 text-lg font-bold rounded-full hover:bg-gray-100 transition">BOOK NOW</Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
