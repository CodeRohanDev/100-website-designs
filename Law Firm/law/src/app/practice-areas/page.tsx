export default function PracticeAreas() {
    const areas = [
        {
            title: "Corporate Law",
            desc: "Comprehensive legal services for businesses of all sizes, from startups to Fortune 500 companies.",
            services: ["Business Formation", "Mergers & Acquisitions", "Corporate Governance", "Securities Law", "Contract Negotiation"]
        },
        {
            title: "Commercial Litigation",
            desc: "Aggressive representation in complex business disputes and courtroom litigation.",
            services: ["Breach of Contract", "Business Torts", "Shareholder Disputes", "Class Actions", "Appeals"]
        },
        {
            title: "Real Estate Law",
            desc: "Full-service real estate legal counsel for transactions and development projects.",
            services: ["Property Transactions", "Commercial Leasing", "Land Use & Zoning", "Real Estate Development", "Title Issues"]
        },
        {
            title: "Employment Law",
            desc: "Protecting employers and employees in workplace matters and disputes.",
            services: ["Employment Contracts", "Discrimination Claims", "Wage & Hour Disputes", "Non-Compete Agreements", "Workplace Investigations"]
        },
        {
            title: "Intellectual Property",
            desc: "Safeguarding your innovations, brands, and creative works.",
            services: ["Patent Prosecution", "Trademark Registration", "Copyright Protection", "Trade Secret Litigation", "IP Licensing"]
        },
        {
            title: "Tax Law",
            desc: "Strategic tax planning and representation in tax controversies.",
            services: ["Tax Planning", "IRS Audits", "Tax Litigation", "Estate Tax Planning", "International Tax"]
        }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="py-20 bg-slate-900 text-white">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold mb-6">Practice Areas</h1>
                    <div className="w-24 h-1 bg-amber-600 mx-auto mb-4"></div>
                    <p className="text-xl max-w-3xl mx-auto">
                        Comprehensive legal services across multiple practice areas
                    </p>
                </div>
            </section>

            {/* Practice Areas */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="space-y-12">
                        {areas.map((area, i) => (
                            <div key={i} className="bg-slate-50 p-10 border-l-4 border-amber-600">
                                <h2 className="text-3xl font-bold mb-4 text-slate-900">{area.title}</h2>
                                <p className="text-lg text-gray-700 mb-6">{area.desc}</p>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {area.services.map((service, j) => (
                                        <div key={j} className="flex items-center gap-2">
                                            <span className="text-amber-600">✓</span>
                                            <span className="text-gray-700">{service}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-amber-600 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-6">Need Legal Assistance?</h2>
                    <p className="text-xl mb-10">
                        Contact us to discuss how we can help with your legal matter
                    </p>
                    <a href="/contact" className="inline-block bg-slate-900 text-white px-12 py-4 font-semibold hover:bg-slate-800 transition">
                        Schedule Consultation
                    </a>
                </div>
            </section>
        </div>
    );
}
