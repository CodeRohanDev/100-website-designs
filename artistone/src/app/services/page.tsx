import Link from "next/link";
import Image from "next/image";

export default function Services() {
    const services = [
        {
            title: "Custom Artwork",
            price: "From $500",
            icon: "🎨",
            features: [
                "Original piece created for you",
                "Multiple revision rounds",
                "High-resolution digital file",
                "Certificate of authenticity",
                "Framing consultation"
            ]
        },
        {
            title: "Art Direction",
            price: "From $1,500",
            icon: "📐",
            features: [
                "Creative strategy development",
                "Visual concept creation",
                "Brand identity design",
                "Campaign art direction",
                "Team collaboration"
            ]
        },
        {
            title: "Portrait Commission",
            price: "From $800",
            icon: "👤",
            features: [
                "Personalized portrait artwork",
                "Choice of medium and style",
                "Multiple size options",
                "Photo consultation included",
                "Delivery within 4-6 weeks"
            ]
        },
        {
            title: "Digital Illustration",
            price: "From $400",
            icon: "💻",
            features: [
                "Custom digital artwork",
                "Commercial usage rights",
                "Multiple format delivery",
                "Unlimited revisions",
                "Fast turnaround time"
            ]
        },
        {
            title: "Mural & Installation",
            price: "From $3,000",
            icon: "🖼️",
            features: [
                "Large-scale artwork",
                "Site visit and consultation",
                "Custom design concept",
                "Professional installation",
                "Maintenance guidance"
            ]
        },
        {
            title: "Art Consultation",
            price: "From $200/hr",
            icon: "💡",
            features: [
                "Expert art advice",
                "Collection curation",
                "Space planning",
                "Artist recommendations",
                "Investment guidance"
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-black text-white">
            {/* Hero */}
            <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1920&q=80"
                    alt="Services"
                    fill
                    className="object-cover opacity-20"
                />
                <div className="relative z-10 text-center px-4">
                    <h1 className="text-6xl font-bold mb-4">MY <span className="text-orange-500">SERVICES</span></h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">Professional art services tailored to your needs</p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-20 bg-zinc-900">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {services.map((service, i) => (
                            <div key={i} className="bg-black p-8 border-2 border-zinc-800 hover:border-orange-500 transition group">
                                <div className="text-6xl mb-4">{service.icon}</div>
                                <h3 className="text-3xl font-bold mb-2 group-hover:text-orange-500 transition">{service.title}</h3>
                                <p className="text-orange-500 text-2xl font-bold mb-6">{service.price}</p>
                                <ul className="space-y-3 mb-8">
                                    {service.features.map((feature, j) => (
                                        <li key={j} className="flex items-start text-gray-400">
                                            <span className="text-orange-500 mr-2">✓</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <Link href="/contact" className="block text-center bg-orange-500 text-black py-3 font-bold hover:bg-orange-600 transition">
                                    GET QUOTE
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="py-20 bg-black">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-bold text-center mb-16">MY <span className="text-orange-500">PROCESS</span></h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { step: "01", title: "Consultation", desc: "We discuss your vision, goals, and requirements" },
                            { step: "02", title: "Concept", desc: "I create initial sketches and concepts for approval" },
                            { step: "03", title: "Creation", desc: "The artwork is brought to life with attention to detail" },
                            { step: "04", title: "Delivery", desc: "Final piece delivered with all necessary files" }
                        ].map((item, i) => (
                            <div key={i} className="text-center">
                                <div className="text-6xl font-bold text-orange-500 mb-4">{item.step}</div>
                                <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                                <p className="text-gray-400">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Packages */}
            <section className="py-20 bg-zinc-900">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-bold text-center mb-16">SPECIAL <span className="text-orange-500">PACKAGES</span></h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-black p-8 border-2 border-zinc-800">
                            <h3 className="text-3xl font-bold mb-4">STARTER</h3>
                            <p className="text-5xl font-bold text-orange-500 mb-6">$1,200</p>
                            <ul className="space-y-3 mb-8 text-gray-400">
                                <li>✓ 1 Custom artwork</li>
                                <li>✓ Digital file delivery</li>
                                <li>✓ 2 revision rounds</li>
                                <li>✓ 2-week turnaround</li>
                            </ul>
                            <Link href="/contact" className="block text-center border-2 border-orange-500 text-orange-500 py-3 font-bold hover:bg-orange-500 hover:text-black transition">
                                CHOOSE PLAN
                            </Link>
                        </div>
                        <div className="bg-gradient-to-b from-orange-600 to-orange-500 p-8 transform scale-105">
                            <h3 className="text-3xl font-bold mb-4 text-black">PROFESSIONAL</h3>
                            <p className="text-5xl font-bold text-black mb-6">$3,500</p>
                            <ul className="space-y-3 mb-8 text-black">
                                <li>✓ 3 Custom artworks</li>
                                <li>✓ All file formats</li>
                                <li>✓ Unlimited revisions</li>
                                <li>✓ Priority support</li>
                                <li>✓ Commercial rights</li>
                            </ul>
                            <Link href="/contact" className="block text-center bg-black text-orange-500 py-3 font-bold hover:bg-zinc-900 transition">
                                CHOOSE PLAN
                            </Link>
                        </div>
                        <div className="bg-black p-8 border-2 border-zinc-800">
                            <h3 className="text-3xl font-bold mb-4">ENTERPRISE</h3>
                            <p className="text-5xl font-bold text-orange-500 mb-6">Custom</p>
                            <ul className="space-y-3 mb-8 text-gray-400">
                                <li>✓ Unlimited artworks</li>
                                <li>✓ Art direction included</li>
                                <li>✓ Dedicated support</li>
                                <li>✓ Full commercial rights</li>
                                <li>✓ Ongoing collaboration</li>
                            </ul>
                            <Link href="/contact" className="block text-center border-2 border-orange-500 text-orange-500 py-3 font-bold hover:bg-orange-500 hover:text-black transition">
                                CONTACT US
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-20 bg-black">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-5xl font-bold text-center mb-16">FREQUENTLY ASKED <span className="text-orange-500">QUESTIONS</span></h2>
                    <div className="space-y-6">
                        {[
                            { q: "How long does a commission take?", a: "Typical turnaround is 2-6 weeks depending on complexity and current workload. Rush orders available for additional fee." },
                            { q: "Do you offer refunds?", a: "50% deposit is non-refundable. Remaining balance refundable before final delivery if not satisfied with the work." },
                            { q: "Can I request revisions?", a: "Yes! Most packages include 2-3 revision rounds. Additional revisions available at hourly rate." },
                            { q: "Do you ship internationally?", a: "Yes, I ship worldwide. Shipping costs calculated based on size and destination." },
                            { q: "What payment methods do you accept?", a: "I accept bank transfers, PayPal, credit cards, and cryptocurrency for international clients." }
                        ].map((faq, i) => (
                            <div key={i} className="bg-zinc-900 p-6 border-l-4 border-orange-500">
                                <h3 className="text-xl font-bold mb-3">{faq.q}</h3>
                                <p className="text-gray-400">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-gradient-to-r from-orange-600 to-orange-500 text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-5xl font-bold text-black mb-6">READY TO START YOUR PROJECT?</h2>
                    <p className="text-xl text-black/80 mb-8">Let's discuss your vision and bring it to life</p>
                    <Link href="/contact" className="inline-block bg-black text-orange-500 px-12 py-4 text-lg font-bold hover:bg-zinc-900 transition">
                        GET IN TOUCH
                    </Link>
                </div>
            </section>
        </div>
    );
}
