export default function Attorneys() {
    const attorneys = [
        {
            name: "Michael Sterling",
            title: "Managing Partner",
            practice: "Corporate Law & M&A",
            bio: "Over 30 years of experience in corporate law, specializing in complex mergers and acquisitions.",
            education: "Harvard Law School, J.D."
        },
        {
            name: "Jennifer Martinez",
            title: "Senior Partner",
            practice: "Commercial Litigation",
            bio: "Renowned litigator with a track record of successful outcomes in high-stakes business disputes.",
            education: "Yale Law School, J.D."
        },
        {
            name: "David Chen",
            title: "Partner",
            practice: "Intellectual Property",
            bio: "Expert in patent law and technology transactions with engineering background.",
            education: "Stanford Law School, J.D."
        },
        {
            name: "Sarah Williams",
            title: "Partner",
            practice: "Real Estate Law",
            bio: "Specializes in commercial real estate transactions and development projects.",
            education: "Columbia Law School, J.D."
        },
        {
            name: "Robert Johnson",
            title: "Partner",
            practice: "Employment Law",
            bio: "Advises employers on all aspects of employment law and workplace compliance.",
            education: "University of Chicago Law School, J.D."
        },
        {
            name: "Emily Thompson",
            title: "Partner",
            practice: "Tax Law",
            bio: "Former IRS attorney with extensive experience in tax planning and controversy.",
            education: "Georgetown Law, J.D., LL.M. (Tax)"
        }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero */}
            <section className="py-20 bg-slate-900 text-white">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h1 className="text-5xl font-bold mb-6">Our Attorneys</h1>
                    <div className="w-24 h-1 bg-amber-600 mx-auto mb-4"></div>
                    <p className="text-xl max-w-3xl mx-auto">
                        Experienced legal professionals dedicated to your success
                    </p>
                </div>
            </section>

            {/* Attorneys Grid */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {attorneys.map((attorney, i) => (
                            <div key={i} className="bg-slate-50 p-8 border-t-4 border-amber-600 hover:shadow-lg transition">
                                <div className="w-24 h-24 bg-slate-300 rounded-full mx-auto mb-6"></div>
                                <h3 className="text-2xl font-bold text-center mb-2 text-slate-900">{attorney.name}</h3>
                                <p className="text-amber-600 text-center font-semibold mb-2">{attorney.title}</p>
                                <p className="text-gray-600 text-center mb-4">{attorney.practice}</p>
                                <p className="text-gray-700 mb-4">{attorney.bio}</p>
                                <p className="text-sm text-gray-600 italic">{attorney.education}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Join Our Team */}
            <section className="py-20 bg-slate-50">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-6 text-slate-900">Join Our Team</h2>
                    <div className="w-24 h-1 bg-amber-600 mx-auto mb-6"></div>
                    <p className="text-lg text-gray-700 mb-10">
                        We're always looking for talented attorneys to join our growing practice. If you're passionate about excellence in legal service, we'd love to hear from you.
                    </p>
                    <a href="/contact" className="inline-block bg-amber-600 text-white px-12 py-4 font-semibold hover:bg-amber-700 transition">
                        View Opportunities
                    </a>
                </div>
            </section>
        </div>
    );
}
