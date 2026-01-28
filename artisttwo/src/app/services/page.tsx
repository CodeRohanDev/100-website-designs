import Link from "next/link";

export default function Services() {
    const services = [
        {
            title: "Custom Artwork",
            price: "From $500",
            features: [
                "Original minimalist piece",
                "Multiple revision rounds",
                "High-resolution files",
                "Certificate of authenticity",
                "Framing consultation"
            ]
        },
        {
            title: "Art Direction",
            price: "From $1,500",
            features: [
                "Creative strategy",
                "Visual concept creation",
                "Brand identity design",
                "Campaign direction",
                "Team collaboration"
            ]
        },
        {
            title: "Portrait Commission",
            price: "From $800",
            features: [
                "Minimalist portrait style",
                "Choice of medium",
                "Multiple size options",
                "Photo consultation",
                "4-6 weeks delivery"
            ]
        },
        {
            title: "Digital Illustration",
            price: "From $400",
            features: [
                "Clean digital artwork",
                "Commercial usage rights",
                "Multiple formats",
                "Unlimited revisions",
                "Fast turnaround"
            ]
        },
        {
            title: "Installation Art",
            price: "From $3,000",
            features: [
                "Large-scale minimalist work",
                "Site consultation",
                "Custom design",
                "Professional installation",
                "Maintenance guide"
            ]
        },
        {
            title: "Art Consultation",
            price: "From $200/hr",
            features: [
                "Expert advice",
                "Collection curation",
                "Space planning",
                "Artist recommendations",
                "Investment guidance"
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="py-32 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <p className="text-blue-600 font-light mb-4 tracking-widest">SERVICES</p>
                    <h1 className="text-6xl font-light text-gray-900 mb-6">What I Offer</h1>
                    <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
                        Professional art services with a minimalist approach
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-32">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                        {services.map((service, i) => (
                            <div key={i} className="border border-gray-200 p-8 hover:border-blue-600 transition">
                                <h3 className="text-3xl font-light mb-4 text-gray-900">{service.title}</h3>
                                <p className="text-blue-600 text-2xl font-light mb-8">{service.price}</p>
                                <ul className="space-y-4 mb-8">
                                    {service.features.map((feature, j) => (
                                        <li key={j} className="flex items-start text-gray-600 font-light">
                                            <span className="text-blue-600 mr-3">—</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <Link href="/contact" className="block text-center border-2 border-blue-600 text-blue-600 py-3 hover:bg-blue-50 transition font-light">
                                    Get Quote
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section className="py-32 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-light text-center mb-20 text-gray-900">My Process</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                        {[
                            { step: "01", title: "Consultation", desc: "We discuss your vision and requirements" },
                            { step: "02", title: "Concept", desc: "I create initial sketches for approval" },
                            { step: "03", title: "Creation", desc: "The artwork is brought to life" },
                            { step: "04", title: "Delivery", desc: "Final piece delivered with files" }
                        ].map((item, i) => (
                            <div key={i} className="text-center">
                                <div className="text-5xl font-light text-blue-600 mb-6">{item.step}</div>
                                <h3 className="text-2xl font-light mb-4 text-gray-900">{item.title}</h3>
                                <p className="text-gray-600 font-light">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Packages */}
            <section className="py-32">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-5xl font-light text-center mb-20 text-gray-900">Packages</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="border border-gray-200 p-12 text-center">
                            <h3 className="text-3xl font-light mb-6 text-gray-900">Starter</h3>
                            <p className="text-5xl font-light text-blue-600 mb-8">$1,200</p>
                            <ul className="space-y-4 mb-8 text-gray-600 font-light">
                                <li>1 Custom artwork</li>
                                <li>Digital file delivery</li>
                                <li>2 revision rounds</li>
                                <li>2-week turnaround</li>
                            </ul>
                            <Link href="/contact" className="block border-2 border-blue-600 text-blue-600 py-3 hover:bg-blue-50 transition font-light">
                                Choose Plan
                            </Link>
                        </div>
                        <div className="bg-blue-600 p-12 text-center transform scale-105">
                            <h3 className="text-3xl font-light mb-6 text-white">Professional</h3>
                            <p className="text-5xl font-light text-white mb-8">$3,500</p>
                            <ul className="space-y-4 mb-8 text-white font-light">
                                <li>3 Custom artworks</li>
                                <li>All file formats</li>
                                <li>Unlimited revisions</li>
                                <li>Priority support</li>
                                <li>Commercial rights</li>
                            </ul>
                            <Link href="/contact" className="block bg-white text-blue-600 py-3 hover:bg-gray-100 transition font-light">
                                Choose Plan
                            </Link>
                        </div>
                        <div className="border border-gray-200 p-12 text-center">
                            <h3 className="text-3xl font-light mb-6 text-gray-900">Enterprise</h3>
                            <p className="text-5xl font-light text-blue-600 mb-8">Custom</p>
                            <ul className="space-y-4 mb-8 text-gray-600 font-light">
                                <li>Unlimited artworks</li>
                                <li>Art direction included</li>
                                <li>Dedicated support</li>
                                <li>Full commercial rights</li>
                                <li>Ongoing collaboration</li>
                            </ul>
                            <Link href="/contact" className="block border-2 border-blue-600 text-blue-600 py-3 hover:bg-blue-50 transition font-light">
                                Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-32 bg-gray-50">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-5xl font-light text-center mb-20 text-gray-900">FAQ</h2>
                    <div className="space-y-8">
                        {[
                            { q: "How long does a commission take?", a: "Typical turnaround is 2-6 weeks depending on complexity. Rush orders available for additional fee." },
                            { q: "Do you offer refunds?", a: "50% deposit is non-refundable. Remaining balance refundable before final delivery if not satisfied." },
                            { q: "Can I request revisions?", a: "Yes! Most packages include 2-3 revision rounds. Additional revisions available at hourly rate." },
                            { q: "Do you ship internationally?", a: "Yes, I ship worldwide. Shipping costs calculated based on size and destination." },
                            { q: "What payment methods do you accept?", a: "I accept bank transfers, PayPal, and credit cards." }
                        ].map((faq, i) => (
                            <div key={i} className="border-l-2 border-blue-600 pl-8">
                                <h3 className="text-xl font-light mb-3 text-gray-900">{faq.q}</h3>
                                <p className="text-gray-600 font-light">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-32 bg-blue-600 text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-5xl font-light text-white mb-8">Ready to Start?</h2>
                    <p className="text-xl text-blue-100 font-light mb-12">Let's discuss your vision</p>
                    <Link href="/contact" className="inline-block bg-white text-blue-600 px-12 py-4 hover:bg-gray-100 transition font-light">
                        Get in Touch
                    </Link>
                </div>
            </section>
        </div>
    );
}
