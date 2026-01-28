export default function PracticeAreas() {
    const areas = [
        {
            icon: "💑",
            title: "Divorce & Separation",
            desc: "We guide you through every aspect of divorce, from filing to final decree, with compassion and expertise.",
            services: [
                "Uncontested Divorce",
                "Contested Divorce",
                "Legal Separation",
                "Annulment",
                "Post-Divorce Modifications"
            ]
        },
        {
            icon: "👨‍👩‍👧",
            title: "Child Custody & Visitation",
            desc: "Protecting your parental rights while prioritizing your children's best interests.",
            services: [
                "Physical Custody",
                "Legal Custody",
                "Visitation Schedules",
                "Parenting Plans",
                "Custody Modifications"
            ]
        },
        {
            icon: "💰",
            title: "Child Support",
            desc: "Ensuring fair financial support arrangements for your children's needs.",
            services: [
                "Child Support Calculations",
                "Support Modifications",
                "Enforcement Actions",
                "Arrears Collection",
                "Support Termination"
            ]
        },
        {
            icon: "💵",
            title: "Alimony & Spousal Support",
            desc: "Advocating for fair spousal support arrangements based on your circumstances.",
            services: [
                "Temporary Alimony",
                "Permanent Alimony",
                "Rehabilitative Support",
                "Modification Requests",
                "Termination of Support"
            ]
        },
        {
            icon: "🏠",
            title: "Property Division",
            desc: "Equitable distribution of marital assets and debts to protect your financial future.",
            services: [
                "Asset Valuation",
                "Real Estate Division",
                "Business Valuation",
                "Retirement Accounts",
                "Debt Allocation"
            ]
        },
        {
            icon: "💍",
            title: "Prenuptial & Postnuptial Agreements",
            desc: "Protecting your assets and clarifying financial expectations in marriage.",
            services: [
                "Prenuptial Agreements",
                "Postnuptial Agreements",
                "Asset Protection",
                "Agreement Review",
                "Modification Services"
            ]
        },
        {
            icon: "⚖️",
            title: "Mediation & Collaborative Law",
            desc: "Alternative dispute resolution to reach agreements without court battles.",
            services: [
                "Divorce Mediation",
                "Custody Mediation",
                "Collaborative Divorce",
                "Settlement Negotiations",
                "Conflict Resolution"
            ]
        },
        {
            icon: "🛡️",
            title: "Protective Orders",
            desc: "Immediate legal protection for victims of domestic violence and abuse.",
            services: [
                "Restraining Orders",
                "Abuse Prevention Orders",
                "Emergency Protection",
                "Order Violations",
                "Safety Planning"
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold mb-6 text-gray-900">Practice Areas</h1>
                    <div className="w-24 h-1 bg-emerald-600 mx-auto mb-4"></div>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Comprehensive family law services to meet your needs
                    </p>
                </div>
            </section>

            {/* Practice Areas */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="space-y-12">
                        {areas.map((area, i) => (
                            <div key={i} className="bg-emerald-50 p-10 rounded-xl">
                                <div className="flex items-start gap-6">
                                    <div className="text-5xl">{area.icon}</div>
                                    <div className="flex-1">
                                        <h2 className="text-3xl font-bold mb-4 text-emerald-700">{area.title}</h2>
                                        <p className="text-lg text-gray-700 mb-6">{area.desc}</p>
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                            {area.services.map((service, j) => (
                                                <div key={j} className="flex items-center gap-2">
                                                    <span className="text-emerald-600">✓</span>
                                                    <span className="text-gray-700">{service}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-emerald-600 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-6">Need Help With a Family Law Matter?</h2>
                    <p className="text-xl mb-10">
                        Schedule a free consultation to discuss your situation
                    </p>
                    <a href="/contact" className="inline-block bg-white text-emerald-600 px-12 py-4 rounded-lg font-semibold hover:bg-emerald-50 transition">
                        Contact Us Today
                    </a>
                </div>
            </section>
        </div>
    );
}
