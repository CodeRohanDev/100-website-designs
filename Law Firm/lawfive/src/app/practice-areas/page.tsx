import Link from "next/link";
import Image from "next/image";

export default function PracticeAreas() {
    return (
        <div className="min-h-screen bg-stone-50">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center bg-gradient-to-br from-purple-900 to-amber-900">
                <div className="max-w-7xl mx-auto px-4 text-white">
                    <h1 className="text-5xl md:text-6xl font-bold mb-6">
                        Estate Planning Services
                    </h1>
                    <p className="text-2xl max-w-3xl leading-relaxed">
                        Comprehensive legal solutions to protect your legacy and secure your family's future
                    </p>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="space-y-12">
                        {/* Wills & Trusts */}
                        <div className="bg-stone-50 p-10 border-l-4 border-purple-700">
                            <div className="flex items-start gap-6">
                                <div className="text-6xl">📜</div>
                                <div className="flex-1">
                                    <h2 className="text-4xl font-bold mb-4 text-purple-800">Wills & Trusts</h2>
                                    <p className="text-xl text-stone-700 leading-relaxed mb-4">
                                        Comprehensive estate planning documents that ensure your wishes are honored and your assets are distributed according to your desires.
                                    </p>
                                    <ul className="text-stone-700 space-y-2 mb-4 ml-4 leading-relaxed">
                                        <li>• Last Will and Testament</li>
                                        <li>• Revocable Living Trusts</li>
                                        <li>• Irrevocable Trusts</li>
                                        <li>• Special Needs Trusts</li>
                                        <li>• Charitable Trusts</li>
                                        <li>• Dynasty Trusts</li>
                                    </ul>
                                    <p className="text-stone-700 text-lg">
                                        <span className="text-purple-700 font-bold">Benefit:</span> Avoid probate, maintain privacy, and ensure smooth asset transfer
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Elder Law */}
                        <div className="bg-stone-50 p-10 border-l-4 border-amber-600">
                            <div className="flex items-start gap-6">
                                <div className="text-6xl">👴</div>
                                <div className="flex-1">
                                    <h2 className="text-4xl font-bold mb-4 text-amber-700">Elder Law</h2>
                                    <p className="text-xl text-stone-700 leading-relaxed mb-4">
                                        Specialized legal guidance for seniors on healthcare, long-term care planning, and government benefits.
                                    </p>
                                    <ul className="text-stone-700 space-y-2 mb-4 ml-4 leading-relaxed">
                                        <li>• Medicaid planning and applications</li>
                                        <li>• Medicare guidance</li>
                                        <li>• Long-term care planning</li>
                                        <li>• Nursing home contracts</li>
                                        <li>• Veterans benefits</li>
                                        <li>• Guardianship and conservatorship</li>
                                    </ul>
                                    <p className="text-stone-700 text-lg">
                                        <span className="text-amber-700 font-bold">Benefit:</span> Protect assets while ensuring quality care in your later years
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Probate Administration */}
                        <div className="bg-stone-50 p-10 border-l-4 border-purple-700">
                            <div className="flex items-start gap-6">
                                <div className="text-6xl">⚖️</div>
                                <div className="flex-1">
                                    <h2 className="text-4xl font-bold mb-4 text-purple-800">Probate Administration</h2>
                                    <p className="text-xl text-stone-700 leading-relaxed mb-4">
                                        Efficient estate administration and representation in probate court proceedings.
                                    </p>
                                    <ul className="text-stone-700 space-y-2 mb-4 ml-4 leading-relaxed">
                                        <li>• Executor and administrator guidance</li>
                                        <li>• Probate court filings</li>
                                        <li>• Asset inventory and valuation</li>
                                        <li>• Creditor claims management</li>
                                        <li>• Estate tax returns</li>
                                        <li>• Final distribution to beneficiaries</li>
                                    </ul>
                                    <p className="text-stone-700 text-lg">
                                        <span className="text-purple-700 font-bold">Benefit:</span> Navigate probate efficiently and minimize family stress
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Asset Protection */}
                        <div className="bg-stone-50 p-10 border-l-4 border-amber-600">
                            <div className="flex items-start gap-6">
                                <div className="text-6xl">🛡️</div>
                                <div className="flex-1">
                                    <h2 className="text-4xl font-bold mb-4 text-amber-700">Asset Protection</h2>
                                    <p className="text-xl text-stone-700 leading-relaxed mb-4">
                                        Strategic planning to shield your wealth from creditors, lawsuits, and other threats.
                                    </p>
                                    <ul className="text-stone-700 space-y-2 mb-4 ml-4 leading-relaxed">
                                        <li>• Domestic asset protection trusts</li>
                                        <li>• Limited liability companies (LLCs)</li>
                                        <li>• Family limited partnerships</li>
                                        <li>• Homestead protection</li>
                                        <li>• Retirement account protection</li>
                                        <li>• Insurance strategies</li>
                                    </ul>
                                    <p className="text-stone-700 text-lg">
                                        <span className="text-amber-700 font-bold">Benefit:</span> Safeguard your hard-earned wealth from unforeseen risks
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Healthcare Directives */}
                        <div className="bg-stone-50 p-10 border-l-4 border-purple-700">
                            <div className="flex items-start gap-6">
                                <div className="text-6xl">🏥</div>
                                <div className="flex-1">
                                    <h2 className="text-4xl font-bold mb-4 text-purple-800">Healthcare Directives</h2>
                                    <p className="text-xl text-stone-700 leading-relaxed mb-4">
                                        Legal documents that ensure your medical wishes are honored if you become incapacitated.
                                    </p>
                                    <ul className="text-stone-700 space-y-2 mb-4 ml-4 leading-relaxed">
                                        <li>• Living wills</li>
                                        <li>• Healthcare powers of attorney</li>
                                        <li>• HIPAA authorizations</li>
                                        <li>• Do Not Resuscitate (DNR) orders</li>
                                        <li>• Organ donation directives</li>
                                        <li>• Physician orders for life-sustaining treatment (POLST)</li>
                                    </ul>
                                    <p className="text-stone-700 text-lg">
                                        <span className="text-purple-700 font-bold">Benefit:</span> Ensure your healthcare wishes are respected and relieve family burden
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Business Succession */}
                        <div className="bg-stone-50 p-10 border-l-4 border-amber-600">
                            <div className="flex items-start gap-6">
                                <div className="text-6xl">💼</div>
                                <div className="flex-1">
                                    <h2 className="text-4xl font-bold mb-4 text-amber-700">Business Succession Planning</h2>
                                    <p className="text-xl text-stone-700 leading-relaxed mb-4">
                                        Strategic planning for the smooth transition of your business to the next generation or new owners.
                                    </p>
                                    <ul className="text-stone-700 space-y-2 mb-4 ml-4 leading-relaxed">
                                        <li>• Buy-sell agreements</li>
                                        <li>• Family business transitions</li>
                                        <li>• Key person insurance</li>
                                        <li>• Business valuation</li>
                                        <li>• Exit strategies</li>
                                        <li>• Management succession planning</li>
                                    </ul>
                                    <p className="text-stone-700 text-lg">
                                        <span className="text-amber-700 font-bold">Benefit:</span> Preserve business value and ensure continuity
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Tax Planning */}
                        <div className="bg-stone-50 p-10 border-l-4 border-purple-700">
                            <div className="flex items-start gap-6">
                                <div className="text-6xl">💰</div>
                                <div className="flex-1">
                                    <h2 className="text-4xl font-bold mb-4 text-purple-800">Estate Tax Planning</h2>
                                    <p className="text-xl text-stone-700 leading-relaxed mb-4">
                                        Sophisticated strategies to minimize estate and gift taxes and maximize wealth transfer.
                                    </p>
                                    <ul className="text-stone-700 space-y-2 mb-4 ml-4 leading-relaxed">
                                        <li>• Annual gift tax exclusions</li>
                                        <li>• Lifetime gift tax exemptions</li>
                                        <li>• Grantor retained annuity trusts (GRATs)</li>
                                        <li>• Qualified personal residence trusts (QPRTs)</li>
                                        <li>• Charitable giving strategies</li>
                                        <li>• Generation-skipping transfer tax planning</li>
                                    </ul>
                                    <p className="text-stone-700 text-lg">
                                        <span className="text-purple-700 font-bold">Benefit:</span> Keep more wealth in your family and less with the IRS
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Powers of Attorney */}
                        <div className="bg-stone-50 p-10 border-l-4 border-amber-600">
                            <div className="flex items-start gap-6">
                                <div className="text-6xl">📋</div>
                                <div className="flex-1">
                                    <h2 className="text-4xl font-bold mb-4 text-amber-700">Powers of Attorney</h2>
                                    <p className="text-xl text-stone-700 leading-relaxed mb-4">
                                        Legal authority for trusted individuals to manage your affairs if you become incapacitated.
                                    </p>
                                    <ul className="text-stone-700 space-y-2 mb-4 ml-4 leading-relaxed">
                                        <li>• Durable financial powers of attorney</li>
                                        <li>• Limited powers of attorney</li>
                                        <li>• Springing powers of attorney</li>
                                        <li>• Agent selection guidance</li>
                                        <li>• Successor agent designation</li>
                                    </ul>
                                    <p className="text-stone-700 text-lg">
                                        <span className="text-amber-700 font-bold">Benefit:</span> Ensure someone you trust can manage your affairs when needed
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-gradient-to-br from-purple-900 to-amber-900 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-6">Ready to Protect Your Legacy?</h2>
                    <p className="text-xl mb-10">
                        Schedule a consultation to discuss your estate planning needs
                    </p>
                    <Link href="/contact" className="inline-block bg-amber-600 text-white px-12 py-4 font-bold hover:bg-amber-700 transition shadow-lg">
                        Contact Us Today
                    </Link>
                </div>
            </section>
        </div>
    );
}
