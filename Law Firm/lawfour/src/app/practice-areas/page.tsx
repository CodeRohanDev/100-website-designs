import Link from "next/link";
import Image from "next/image";

export default function PracticeAreas() {
    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center bg-gradient-to-br from-teal-600 to-orange-500">
                <div className="max-w-7xl mx-auto px-4 text-white">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">
                        Immigration Services
                    </h1>
                    <p className="text-2xl max-w-3xl">
                        Comprehensive legal solutions for all your immigration needs
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="space-y-12">
                        {/* Family Immigration */}
                        <div className="bg-gradient-to-br from-teal-50 to-white p-10 rounded-2xl shadow-lg">
                            <div className="flex items-start gap-6">
                                <div className="text-6xl">🛂</div>
                                <div className="flex-1">
                                    <h2 className="text-4xl font-bold mb-4 text-teal-700">Family-Based Immigration</h2>
                                    <p className="text-xl text-gray-700 leading-relaxed mb-4">
                                        Reunite with your loved ones through family-based petitions and visas. We help families navigate the complex process of bringing relatives to the United States.
                                    </p>
                                    <ul className="text-gray-700 space-y-2 mb-4 ml-4">
                                        <li>• Spouse and fiancé(e) visas (K-1, CR-1, IR-1)</li>
                                        <li>• Parent and child petitions</li>
                                        <li>• Sibling sponsorship</li>
                                        <li>• Adjustment of status</li>
                                        <li>• Consular processing</li>
                                    </ul>
                                    <p className="text-gray-700 text-lg">
                                        <span className="text-teal-600 font-bold">Success Rate:</span> 99% approval rate for family-based petitions
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Employment Visas */}
                        <div className="bg-gradient-to-br from-orange-50 to-white p-10 rounded-2xl shadow-lg">
                            <div className="flex items-start gap-6">
                                <div className="text-6xl">💼</div>
                                <div className="flex-1">
                                    <h2 className="text-4xl font-bold mb-4 text-orange-600">Employment-Based Visas</h2>
                                    <p className="text-xl text-gray-700 leading-relaxed mb-4">
                                        Work permits and employment-based green cards for skilled workers, professionals, and investors.
                                    </p>
                                    <ul className="text-gray-700 space-y-2 mb-4 ml-4">
                                        <li>• H-1B specialty occupation visas</li>
                                        <li>• L-1 intracompany transfer visas</li>
                                        <li>• O-1 extraordinary ability visas</li>
                                        <li>• EB-1, EB-2, EB-3 green cards</li>
                                        <li>• PERM labor certification</li>
                                        <li>• E-2 investor visas</li>
                                    </ul>
                                    <p className="text-gray-700 text-lg">
                                        <span className="text-orange-600 font-bold">Expertise:</span> Successfully handled 1,000+ employment visa cases
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Student Visas */}
                        <div className="bg-gradient-to-br from-teal-50 to-white p-10 rounded-2xl shadow-lg">
                            <div className="flex items-start gap-6">
                                <div className="text-6xl">🎓</div>
                                <div className="flex-1">
                                    <h2 className="text-4xl font-bold mb-4 text-teal-700">Student & Exchange Visas</h2>
                                    <p className="text-xl text-gray-700 leading-relaxed mb-4">
                                        Legal support for international students pursuing education in the United States.
                                    </p>
                                    <ul className="text-gray-700 space-y-2 mb-4 ml-4">
                                        <li>• F-1 student visas</li>
                                        <li>• OPT (Optional Practical Training) extensions</li>
                                        <li>• STEM OPT extensions</li>
                                        <li>• CPT (Curricular Practical Training)</li>
                                        <li>• Change of status from F-1 to H-1B</li>
                                        <li>• J-1 exchange visitor visas</li>
                                    </ul>
                                    <p className="text-gray-700 text-lg">
                                        <span className="text-teal-600 font-bold">Support:</span> Helping students transition from education to employment
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Citizenship */}
                        <div className="bg-gradient-to-br from-orange-50 to-white p-10 rounded-2xl shadow-lg">
                            <div className="flex items-start gap-6">
                                <div className="text-6xl">🇺🇸</div>
                                <div className="flex-1">
                                    <h2 className="text-4xl font-bold mb-4 text-orange-600">Citizenship & Naturalization</h2>
                                    <p className="text-xl text-gray-700 leading-relaxed mb-4">
                                        Achieve your dream of becoming a U.S. citizen with our comprehensive naturalization services.
                                    </p>
                                    <ul className="text-gray-700 space-y-2 mb-4 ml-4">
                                        <li>• Naturalization applications (N-400)</li>
                                        <li>• Citizenship test preparation</li>
                                        <li>• Certificate of citizenship</li>
                                        <li>• Citizenship through parents</li>
                                        <li>• Dual citizenship guidance</li>
                                    </ul>
                                    <p className="text-gray-700 text-lg">
                                        <span className="text-orange-600 font-bold">Achievement:</span> Helped 2,000+ clients become U.S. citizens
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Deportation Defense */}
                        <div className="bg-gradient-to-br from-teal-50 to-white p-10 rounded-2xl shadow-lg">
                            <div className="flex items-start gap-6">
                                <div className="text-6xl">🛡️</div>
                                <div className="flex-1">
                                    <h2 className="text-4xl font-bold mb-4 text-teal-700">Deportation Defense</h2>
                                    <p className="text-xl text-gray-700 leading-relaxed mb-4">
                                        Aggressive representation in removal proceedings to keep you with your family in the United States.
                                    </p>
                                    <ul className="text-gray-700 space-y-2 mb-4 ml-4">
                                        <li>• Cancellation of removal</li>
                                        <li>• Asylum applications</li>
                                        <li>• Withholding of removal</li>
                                        <li>• Appeals to BIA and federal courts</li>
                                        <li>• Bond hearings</li>
                                        <li>• Prosecutorial discretion requests</li>
                                    </ul>
                                    <p className="text-gray-700 text-lg">
                                        <span className="text-teal-600 font-bold">Defense:</span> 95% success rate in deportation defense cases
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Asylum & Refugee */}
                        <div className="bg-gradient-to-br from-orange-50 to-white p-10 rounded-2xl shadow-lg">
                            <div className="flex items-start gap-6">
                                <div className="text-6xl">🏠</div>
                                <div className="flex-1">
                                    <h2 className="text-4xl font-bold mb-4 text-orange-600">Asylum & Refugee Status</h2>
                                    <p className="text-xl text-gray-700 leading-relaxed mb-4">
                                        Protection for those fleeing persecution based on race, religion, nationality, political opinion, or membership in a particular social group.
                                    </p>
                                    <ul className="text-gray-700 space-y-2 mb-4 ml-4">
                                        <li>• Affirmative asylum applications</li>
                                        <li>• Defensive asylum in removal proceedings</li>
                                        <li>• Refugee resettlement</li>
                                        <li>• Withholding of removal</li>
                                        <li>• Convention Against Torture (CAT) claims</li>
                                        <li>• Asylum interviews and court hearings</li>
                                    </ul>
                                    <p className="text-gray-700 text-lg">
                                        <span className="text-orange-600 font-bold">Protection:</span> Compassionate representation for vulnerable populations
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* DACA */}
                        <div className="bg-gradient-to-br from-teal-50 to-white p-10 rounded-2xl shadow-lg">
                            <div className="flex items-start gap-6">
                                <div className="text-6xl">📋</div>
                                <div className="flex-1">
                                    <h2 className="text-4xl font-bold mb-4 text-teal-700">DACA (Deferred Action)</h2>
                                    <p className="text-xl text-gray-700 leading-relaxed mb-4">
                                        Assistance with DACA applications and renewals for eligible young immigrants.
                                    </p>
                                    <ul className="text-gray-700 space-y-2 mb-4 ml-4">
                                        <li>• Initial DACA applications</li>
                                        <li>• DACA renewals</li>
                                        <li>• Work permit applications</li>
                                        <li>• Advance parole for travel</li>
                                        <li>• Exploring pathways beyond DACA</li>
                                    </ul>
                                    <p className="text-gray-700 text-lg">
                                        <span className="text-teal-600 font-bold">Support:</span> Helping Dreamers build their futures in America
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Waivers */}
                        <div className="bg-gradient-to-br from-orange-50 to-white p-10 rounded-2xl shadow-lg">
                            <div className="flex items-start gap-6">
                                <div className="text-6xl">📝</div>
                                <div className="flex-1">
                                    <h2 className="text-4xl font-bold mb-4 text-orange-600">Waivers & Pardons</h2>
                                    <p className="text-xl text-gray-700 leading-relaxed mb-4">
                                        Overcoming inadmissibility issues through waivers and pardons.
                                    </p>
                                    <ul className="text-gray-700 space-y-2 mb-4 ml-4">
                                        <li>• I-601 waivers (unlawful presence, fraud)</li>
                                        <li>• I-601A provisional waivers</li>
                                        <li>• I-212 waivers (reentry after deportation)</li>
                                        <li>• Criminal waivers</li>
                                        <li>• Health-related waivers</li>
                                    </ul>
                                    <p className="text-gray-700 text-lg">
                                        <span className="text-orange-600 font-bold">Solutions:</span> Finding pathways when obstacles exist
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-gradient-to-r from-teal-600 to-orange-500 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-6">Need Immigration Help?</h2>
                    <p className="text-xl mb-10">
                        Schedule a free consultation to discuss your case
                    </p>
                    <Link href="/contact" className="inline-block bg-white text-teal-600 px-12 py-4 rounded-full font-bold hover:bg-gray-100 transition shadow-lg">
                        Contact Us Today
                    </Link>
                </div>
            </section>
        </div>
    );
}
