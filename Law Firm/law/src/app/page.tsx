import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center">
        <Image
          src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1920&q=80"
          alt="Law Office"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-slate-900/80"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Excellence in <span className="text-amber-500">Legal Representation</span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-2xl">
            Trusted corporate law firm delivering strategic solutions for businesses and individuals
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contact" className="bg-amber-600 text-white px-8 py-4 font-semibold hover:bg-amber-700 transition text-center">
              Schedule Consultation
            </Link>
            <Link href="/practice-areas" className="border-2 border-white text-white px-8 py-4 font-semibold hover:bg-white hover:text-slate-900 transition text-center">
              Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-slate-900">Practice Areas</h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Corporate Law", desc: "Business formation, mergers, acquisitions, and corporate governance" },
              { title: "Commercial Litigation", desc: "Complex business disputes and courtroom representation" },
              { title: "Real Estate", desc: "Property transactions, leasing, and real estate development" },
              { title: "Employment Law", desc: "Workplace disputes, contracts, and compliance matters" },
              { title: "Intellectual Property", desc: "Patents, trademarks, copyrights, and trade secrets" },
              { title: "Tax Law", desc: "Tax planning, compliance, and dispute resolution" }
            ].map((area, i) => (
              <div key={i} className="bg-slate-50 p-8 border-l-4 border-amber-600 hover:shadow-lg transition">
                <h3 className="text-2xl font-bold mb-4 text-slate-900">{area.title}</h3>
                <p className="text-gray-600 mb-4">{area.desc}</p>
                <Link href="/practice-areas" className="text-amber-600 font-semibold hover:text-amber-700">
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose Sterling & Associates</h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: "50+", label: "Years Combined Experience" },
              { number: "1000+", label: "Cases Won" },
              { number: "98%", label: "Client Satisfaction" },
              { number: "24/7", label: "Client Support" }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl font-bold text-amber-500 mb-2">{stat.number}</div>
                <div className="text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-slate-900">Client Testimonials</h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { text: "Sterling & Associates provided exceptional legal guidance during our merger. Their expertise and professionalism were invaluable.", author: "John Smith, CEO" },
              { text: "The team's attention to detail and strategic thinking helped us navigate complex litigation successfully.", author: "Sarah Johnson, CFO" }
            ].map((testimonial, i) => (
              <div key={i} className="bg-slate-50 p-8 border-l-4 border-amber-600">
                <p className="text-lg text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <p className="font-semibold text-slate-900">— {testimonial.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-slate-900">Our Approach</h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine legal expertise with business acumen to deliver strategic solutions
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-10 border-l-4 border-amber-600">
              <h3 className="text-2xl font-bold mb-4 text-slate-900">Client-Centered Service</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                We take the time to understand your unique situation, goals, and concerns. Our attorneys work closely with you to develop customized legal strategies that align with your objectives.
              </p>
              <p className="text-gray-700 leading-relaxed">
                You'll have direct access to experienced attorneys who are committed to keeping you informed throughout the legal process.
              </p>
            </div>
            <div className="bg-white p-10 border-l-4 border-amber-600">
              <h3 className="text-2xl font-bold mb-4 text-slate-900">Results-Driven Advocacy</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Our track record speaks for itself. We've successfully represented clients in complex matters, securing favorable outcomes through skilled negotiation and aggressive litigation when necessary.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We're not afraid to take on challenging cases and fight for what's right.
              </p>
            </div>
            <div className="bg-white p-10 border-l-4 border-amber-600">
              <h3 className="text-2xl font-bold mb-4 text-slate-900">Innovative Solutions</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                The legal landscape is constantly evolving. We stay ahead of changes in law and leverage technology to provide efficient, cost-effective legal services.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our forward-thinking approach ensures you receive modern solutions to complex legal challenges.
              </p>
            </div>
            <div className="bg-white p-10 border-l-4 border-amber-600">
              <h3 className="text-2xl font-bold mb-4 text-slate-900">Ethical Excellence</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                We uphold the highest standards of professional ethics and integrity. Our reputation is built on trust, transparency, and honest communication with our clients.
              </p>
              <p className="text-gray-700 leading-relaxed">
                You can count on us to provide candid advice and act in your best interests at all times.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-slate-900">Industries We Serve</h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Deep industry knowledge across multiple sectors
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              "Technology", "Healthcare", "Financial Services", "Manufacturing",
              "Real Estate", "Retail", "Energy", "Telecommunications",
              "Transportation", "Hospitality", "Education", "Non-Profit"
            ].map((industry, i) => (
              <div key={i} className="bg-slate-50 p-6 text-center border-t-2 border-amber-600 hover:shadow-lg transition">
                <p className="font-semibold text-slate-900">{industry}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Successes */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Recent Successes</h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto mb-4"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Proven results for our clients
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "$50M Merger Completed",
                desc: "Successfully advised on complex cross-border merger transaction",
                category: "Corporate Law"
              },
              {
                title: "Landmark Litigation Victory",
                desc: "Won significant commercial dispute resulting in $15M judgment",
                category: "Litigation"
              },
              {
                title: "Major Real Estate Deal",
                desc: "Closed $100M commercial property acquisition",
                category: "Real Estate"
              }
            ].map((success, i) => (
              <div key={i} className="bg-slate-800 p-8 border-l-4 border-amber-600">
                <p className="text-amber-500 text-sm font-semibold mb-2">{success.category}</p>
                <h3 className="text-2xl font-bold mb-4">{success.title}</h3>
                <p className="text-gray-300">{success.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-slate-900">How We Work</h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A proven process for delivering exceptional results
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Initial Consultation",
                desc: "We meet to understand your legal needs and assess how we can help"
              },
              {
                step: "02",
                title: "Strategy Development",
                desc: "Our team develops a customized legal strategy tailored to your goals"
              },
              {
                step: "03",
                title: "Implementation",
                desc: "We execute the strategy with precision and keep you informed every step"
              },
              {
                step: "04",
                title: "Resolution",
                desc: "We work tirelessly to achieve the best possible outcome for your matter"
              }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-20 h-20 bg-amber-600 text-white text-3xl font-bold rounded-full flex items-center justify-center mx-auto mb-6">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3 text-slate-900">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-slate-900">Frequently Asked Questions</h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
          </div>
          <div className="space-y-6">
            {[
              {
                q: "How much do your services cost?",
                a: "Our fees vary depending on the complexity and nature of your legal matter. We offer transparent pricing and will discuss fee structures during your initial consultation. We provide various billing options including hourly rates, flat fees, and contingency arrangements where appropriate."
              },
              {
                q: "How quickly can you start working on my case?",
                a: "We understand that legal matters often require prompt attention. In most cases, we can begin working on your matter within 24-48 hours of your initial consultation. For urgent matters, we offer expedited service."
              },
              {
                q: "Do you handle cases outside of New York?",
                a: "Yes, we regularly handle matters across the United States and internationally. Our attorneys are licensed in multiple jurisdictions and have extensive experience with multi-state and cross-border legal matters."
              },
              {
                q: "What should I bring to my initial consultation?",
                a: "Please bring any relevant documents related to your legal matter, including contracts, correspondence, court documents, or other materials. A list of questions or concerns you'd like to discuss is also helpful."
              }
            ].map((faq, i) => (
              <div key={i} className="bg-white p-8 border-l-4 border-amber-600">
                <h3 className="text-xl font-bold mb-3 text-slate-900">{faq.q}</h3>
                <p className="text-gray-700 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog/Resources Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-slate-900">Legal Insights</h2>
            <div className="w-24 h-1 bg-amber-600 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stay informed with our latest articles and updates
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Understanding Corporate Governance in 2026",
                date: "January 15, 2026",
                excerpt: "Key considerations for boards and executives in the evolving regulatory landscape..."
              },
              {
                title: "New Employment Law Regulations",
                date: "January 10, 2026",
                excerpt: "What employers need to know about recent changes to workplace compliance requirements..."
              },
              {
                title: "Intellectual Property Protection Strategies",
                date: "January 5, 2026",
                excerpt: "Essential steps to safeguard your innovations and creative works in the digital age..."
              }
            ].map((article, i) => (
              <div key={i} className="bg-slate-50 p-8 hover:shadow-lg transition">
                <p className="text-amber-600 text-sm font-semibold mb-2">{article.date}</p>
                <h3 className="text-xl font-bold mb-3 text-slate-900">{article.title}</h3>
                <p className="text-gray-600 mb-4">{article.excerpt}</p>
                <a href="#" className="text-amber-600 font-semibold hover:text-amber-700">
                  Read More →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-amber-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Discuss Your Legal Needs?</h2>
          <p className="text-xl mb-10">
            Contact us today for a confidential consultation
          </p>
          <Link href="/contact" className="inline-block bg-slate-900 text-white px-12 py-4 font-semibold hover:bg-slate-800 transition">
            Schedule Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
