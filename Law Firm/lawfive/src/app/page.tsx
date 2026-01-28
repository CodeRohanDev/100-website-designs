import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center bg-gradient-to-br from-purple-900 via-purple-800 to-amber-900">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1920&q=80"
            alt="Estate Planning"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Protecting Your Legacy.<br />
            <span className="text-amber-400">Securing Your Future.</span>
          </h1>
          <p className="text-xl md:text-2xl mb-10 max-w-3xl leading-relaxed">
            Comprehensive estate planning services to preserve your wealth and provide peace of mind for generations
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/contact" className="bg-amber-600 text-white px-8 py-4 font-bold hover:bg-amber-700 transition text-center">
              Schedule Consultation
            </Link>
            <Link href="/practice-areas" className="border-2 border-white text-white px-8 py-4 font-bold hover:bg-white hover:text-purple-900 transition text-center">
              Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-stone-900">Our Estate Planning Services</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-700 to-amber-600 mx-auto mb-4"></div>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              Tailored solutions to protect your assets and provide for your loved ones
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Wills & Trusts",
                desc: "Comprehensive estate planning documents to ensure your wishes are honored",
                icon: "📜"
              },
              {
                title: "Elder Law",
                desc: "Legal guidance for seniors on healthcare, long-term care, and benefits",
                icon: "👴"
              },
              {
                title: "Probate Administration",
                desc: "Efficient estate administration and probate court representation",
                icon: "⚖️"
              },
              {
                title: "Asset Protection",
                desc: "Strategies to shield your wealth from creditors and lawsuits",
                icon: "🛡️"
              },
              {
                title: "Healthcare Directives",
                desc: "Living wills and healthcare powers of attorney for medical decisions",
                icon: "🏥"
              },
              {
                title: "Business Succession",
                desc: "Planning for the smooth transition of your business to the next generation",
                icon: "💼"
              }
            ].map((service, i) => (
              <div key={i} className="bg-stone-50 p-8 border-l-4 border-purple-700 hover:shadow-lg transition">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-stone-900">{service.title}</h3>
                <p className="text-stone-600 mb-4 leading-relaxed">{service.desc}</p>
                <Link href="/practice-areas" className="text-purple-700 font-bold hover:text-purple-800">
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-purple-900 to-purple-800 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Families Trust Us</h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: "40+", label: "Years Experience" },
              { number: "3000+", label: "Estates Planned" },
              { number: "$2B+", label: "Assets Protected" },
              { number: "100%", label: "Client Satisfaction" }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl font-bold mb-2 text-amber-400">{stat.number}</div>
                <div className="text-purple-200">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-stone-900">Our Comprehensive Approach</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-700 to-amber-600 mx-auto mb-4"></div>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              We take the time to understand your unique situation and create customized estate plans
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-stone-50 p-10 border-l-4 border-purple-700">
              <h3 className="text-2xl font-bold mb-4 text-purple-800">Personalized Planning</h3>
              <p className="text-stone-700 leading-relaxed mb-4">
                Every family is unique, and your estate plan should reflect your specific goals, values, and circumstances. We take the time to understand what matters most to you.
              </p>
              <p className="text-stone-700 leading-relaxed">
                From simple wills to complex trust structures, we design solutions tailored to your needs.
              </p>
            </div>
            <div className="bg-stone-50 p-10 border-l-4 border-amber-600">
              <h3 className="text-2xl font-bold mb-4 text-amber-700">Tax Efficiency</h3>
              <p className="text-stone-700 leading-relaxed mb-4">
                We employ sophisticated strategies to minimize estate taxes and maximize the wealth you pass to your heirs.
              </p>
              <p className="text-stone-700 leading-relaxed">
                Our attorneys stay current with tax law changes to ensure your plan remains optimized.
              </p>
            </div>
            <div className="bg-stone-50 p-10 border-l-4 border-purple-700">
              <h3 className="text-2xl font-bold mb-4 text-purple-800">Family Harmony</h3>
              <p className="text-stone-700 leading-relaxed mb-4">
                Clear estate planning prevents family disputes and ensures your wishes are understood and respected.
              </p>
              <p className="text-stone-700 leading-relaxed">
                We facilitate family meetings and help navigate sensitive conversations about inheritance.
              </p>
            </div>
            <div className="bg-stone-50 p-10 border-l-4 border-amber-600">
              <h3 className="text-2xl font-bold mb-4 text-amber-700">Ongoing Support</h3>
              <p className="text-stone-700 leading-relaxed mb-4">
                Estate planning isn't a one-time event. We provide regular reviews and updates as your life circumstances change.
              </p>
              <p className="text-stone-700 leading-relaxed">
                Our clients receive priority service and ongoing guidance throughout their lives.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-stone-900">Client Testimonials</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-700 to-amber-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                text: "Legacy & Trust helped us create a comprehensive estate plan that gives us complete peace of mind. Their expertise and attention to detail were exceptional.",
                author: "Robert & Margaret Thompson",
                case: "Estate Planning"
              },
              {
                text: "When my father passed, they guided us through probate with compassion and professionalism. They made a difficult time much easier for our family.",
                author: "Elizabeth Morrison",
                case: "Probate Administration"
              },
              {
                text: "Their elder law expertise helped my mother qualify for benefits while protecting her assets. I'm so grateful for their guidance.",
                author: "James Patterson",
                case: "Elder Law"
              },
              {
                text: "The trust they created for our family business ensures a smooth transition to the next generation. Highly recommend their services.",
                author: "David Chen",
                case: "Business Succession"
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-8 border-l-4 border-purple-700 shadow-md">
                <p className="text-lg text-stone-700 mb-4 italic leading-relaxed">"{testimonial.text}"</p>
                <div className="border-t border-stone-200 pt-4">
                  <p className="font-bold text-stone-900">{testimonial.author}</p>
                  <p className="text-sm text-purple-700 font-semibold">{testimonial.case}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-stone-900">Our Estate Planning Process</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-700 to-amber-600 mx-auto mb-4"></div>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              A thoughtful, comprehensive approach to protecting your legacy
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Initial Consultation",
                desc: "We meet to discuss your goals, family situation, and assets"
              },
              {
                step: "2",
                title: "Plan Design",
                desc: "We create a customized estate plan tailored to your needs"
              },
              {
                step: "3",
                title: "Document Preparation",
                desc: "We draft all necessary legal documents with precision"
              },
              {
                step: "4",
                title: "Implementation & Review",
                desc: "We execute your plan and provide ongoing support"
              }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-700 to-amber-600 text-white text-3xl font-bold flex items-center justify-center mx-auto mb-6 shadow-lg">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3 text-stone-900">{item.title}</h3>
                <p className="text-stone-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Estate Planning Topics */}
      <section className="py-20 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-stone-900">Estate Planning Resources</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-700 to-amber-600 mx-auto mb-4"></div>
            <p className="text-xl text-stone-600 max-w-3xl mx-auto">
              Educational resources to help you understand estate planning
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Understanding Revocable Living Trusts",
                excerpt: "Learn how trusts can help you avoid probate and maintain privacy...",
                category: "Trusts"
              },
              {
                title: "Estate Tax Planning Strategies",
                excerpt: "Minimize estate taxes and maximize wealth transfer to your heirs...",
                category: "Tax Planning"
              },
              {
                title: "Planning for Long-Term Care",
                excerpt: "Protect your assets while ensuring quality care in your later years...",
                category: "Elder Law"
              }
            ].map((article, i) => (
              <div key={i} className="bg-white p-8 hover:shadow-lg transition">
                <p className="text-purple-700 text-sm font-bold mb-2">{article.category}</p>
                <h3 className="text-xl font-bold mb-3 text-stone-900">{article.title}</h3>
                <p className="text-stone-600 mb-4 leading-relaxed">{article.excerpt}</p>
                <a href="#" className="text-purple-700 font-bold hover:text-purple-800">
                  Read More →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-stone-900">Common Questions</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-700 to-amber-600 mx-auto"></div>
          </div>
          <div className="space-y-6">
            {[
              {
                q: "Do I need an estate plan?",
                a: "Yes. Everyone with assets or loved ones needs an estate plan. Without one, state law determines how your assets are distributed and who makes decisions if you become incapacitated. An estate plan ensures your wishes are honored and your family is protected."
              },
              {
                q: "What's the difference between a will and a trust?",
                a: "A will takes effect after death and goes through probate court. A trust can take effect during your lifetime, avoids probate, and provides more privacy and control. Many people benefit from having both as part of a comprehensive estate plan."
              },
              {
                q: "How much does estate planning cost?",
                a: "Costs vary based on the complexity of your situation. Simple wills start at a few hundred dollars, while comprehensive trust-based plans may cost several thousand. We provide transparent pricing during your consultation. The cost of planning is minimal compared to the expense and stress of not having a plan."
              },
              {
                q: "When should I update my estate plan?",
                a: "Review your plan every 3-5 years or after major life events like marriage, divorce, births, deaths, significant asset changes, or moves to another state. We offer complimentary reviews for our clients."
              }
            ].map((faq, i) => (
              <div key={i} className="bg-stone-50 p-8 border-l-4 border-purple-700">
                <h3 className="text-xl font-bold mb-3 text-purple-800">{faq.q}</h3>
                <p className="text-stone-700 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-purple-900 to-amber-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Protect Your Legacy Today</h2>
          <p className="text-xl mb-10">
            Schedule a consultation to discuss your estate planning needs
          </p>
          <Link href="/contact" className="inline-block bg-amber-600 text-white px-12 py-4 font-bold hover:bg-amber-700 transition shadow-lg">
            Schedule Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
