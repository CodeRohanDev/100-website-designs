export default function Attorneys() {
    const attorneys = [
        {
            name: "Rebecca Harmony",
            title: "Founding Partner",
            practice: "Divorce & Family Law",
            bio: "With over 25 years of experience, Rebecca founded Harmony Family Law to provide compassionate, effective representation to families in transition.",
            education: "Boston University School of Law, J.D."
        },
        {
            name: "James Mitchell",
            title: "Senior Partner",
            practice: "Child Custody & Support",
            bio: "James specializes in complex custody matters and is known for his child-focused approach to family law.",
            education: "Harvard Law School, J.D."
        },
        {
            name: "Maria Santos",
            title: "Partner",
            practice: "Mediation & Collaborative Law",
            bio: "A certified mediator, Maria helps families reach amicable agreements and avoid contentious court battles.",
            education: "Northeastern University School of Law, J.D."
        },
        {
            name: "David Chen",
            title: "Associate Attorney",
            practice: "Property Division & Alimony",
            bio: "David brings financial expertise to complex property division and spousal support matters.",
            education: "Boston College Law School, J.D."
        },
        {
            name: "Lisa Thompson",
            title: "Associate Attorney",
            practice: "Protective Orders & Domestic Violence",
            bio: "Lisa is dedicated to protecting victims of domestic violence and securing their safety.",
            education: "Suffolk University Law School, J.D."
        },
        {
            name: "Michael O'Brien",
            title: "Associate Attorney",
            practice: "Prenuptial Agreements",
            bio: "Michael helps couples protect their assets and establish clear expectations before marriage.",
            education: "Boston University School of Law, J.D."
        }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="py-20 bg-gradient-to-br from-emerald-50 to-teal-50">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold mb-6 text-gray-900">Our Attorneys</h1>
                    <div className="w-24 h-1 bg-emerald-600 mx-auto mb-4"></div>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Experienced, compassionate attorneys dedicated to your family's well-being
                    </p>
                </div>
            </section>

            {/* Attorneys Grid */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {attorneys.map((attorney, i) => (
                            <div key={i} className="bg-emerald-50 p-8 rounded-xl hover:shadow-lg transition">
                                <div className="w-32 h-32 bg-emerald-200 rounded-full mx-auto mb-6"></div>
                                <h3 className="text-2xl font-bold text-center mb-2 text-gray-900">{attorney.name}</h3>
                                <p className="text-emerald-600 text-center font-semibold mb-2">{attorney.title}</p>
                                <p className="text-gray-600 text-center mb-4">{attorney.practice}</p>
                                <p className="text-gray-700 mb-4">{attorney.bio}</p>
                                <p className="text-sm text-gray-600 italic">{attorney.education}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Join Our Team */}
            <section className="py-20 bg-emerald-50">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-6 text-gray-900">Join Our Team</h2>
                    <div className="w-24 h-1 bg-emerald-600 mx-auto mb-6"></div>
                    <p className="text-lg text-gray-700 mb-10">
                        We're always looking for compassionate, skilled attorneys who share our commitment to helping families. If you're passionate about family law and making a difference, we'd love to hear from you.
                    </p>
                    <a href="/contact" className="inline-block bg-emerald-600 text-white px-12 py-4 rounded-lg font-semibold hover:bg-emerald-700 transition">
                        View Opportunities
                    </a>
                </div>
            </section>
        </div>
    );
}
