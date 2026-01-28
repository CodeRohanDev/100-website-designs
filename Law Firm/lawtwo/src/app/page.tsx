import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center bg-gradient-to-br from-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
              Guiding Families Through <span className="text-emerald-600">Life's Transitions</span>
            </h1>
            <p className="text-xl mb-8 text-gray-600 leading-relaxed">
              Compassionate, experienced family law attorneys dedicated to protecting what matters most to you
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-emerald-700 transition text-center">
                Free Consultation
              </Link>
              <Link href="/practice-areas" className="border-2 border-emerald-600 text-emerald-600 px-8 py-4 rounded-lg font-semibold hover:bg-emerald-50 transition text-center">
                Our Services
              </Link>
            </div>
          </div>
          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1511895426328-dc8714191300?w=800&q=80"
              alt="Family"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">How We Can Help</h2>
            <div className="w-24 h-1 bg-emerald-600 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive family law services tailored to your unique situation
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "💑",
                title: "Divorce & Separation",
                desc: "Compassionate guidance through the divorce process, protecting your rights and interests"
              },
              {
                icon: "👨‍👩‍👧",
                title: "Child Custody",
                desc: "Advocating for the best interests of your children in custody and visitation matters"
              },
              {
                icon: "💰",
                title: "Child Support",
                desc: "Ensuring fair child support arrangements that meet your children's needs"
              },
              {
                icon: "🏠",
                title: "Property Division",
                desc: "Fair and equitable distribution of marital assets and debts"
              },
              {
                icon: "💍",
                title: "Prenuptial Agreements",
                desc: "Protecting your assets and clarifying expectations before marriage"
              },
              {
                icon: "⚖️",
                title: "Mediation Services",
                desc: "Collaborative solutions to resolve family disputes amicably"
              }
            ].map((area, i) => (
              <div key={i} className="bg-emerald-50 p-8 rounded-xl hover:shadow-lg transition">
                <div className="text-4xl mb-4">{area.icon}</div>
                <h3 className="text-2xl font-semibold mb-4 text-gray-900">{area.title}</h3>
                <p className="text-gray-600 mb-4">{area.desc}</p>
                <Link href="/practice-areas" className="text-emerald-600 font-semibold hover:text-emerald-700">
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Families Choose Us</h2>
            <div className="w-24 h-1 bg-white mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: "25+", label: "Years Experience" },
              { number: "2000+", label: "Families Helped" },
              { number: "95%", label: "Success Rate" },
              { number: "100%", label: "Dedicated Support" }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-emerald-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Our Compassionate Approach</h2>
            <div className="w-24 h-1 bg-emerald-600 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We understand that family law matters are deeply personal and emotional
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-emerald-50 p-10 rounded-xl">
              <h3 className="text-2xl font-semibold mb-4 text-emerald-700">Personalized Attention</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Every family is unique, and we take the time to understand your specific situation, concerns, and goals. You're not just a case number to us.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We provide direct access to experienced attorneys who will guide you through every step of the process.
              </p>
            </div>
            <div className="bg-emerald-50 p-10 rounded-xl">
              <h3 className="text-2xl font-semibold mb-4 text-emerald-700">Child-Focused Solutions</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                When children are involved, their well-being is our top priority. We work to minimize conflict and find solutions that serve their best interests.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our goal is to help families transition in a way that protects children from unnecessary stress.
              </p>
            </div>
            <div className="bg-emerald-50 p-10 rounded-xl">
              <h3 className="text-2xl font-semibold mb-4 text-emerald-700">Collaborative When Possible</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                We believe in exploring all options for resolution, including mediation and collaborative law, before resorting to litigation.
              </p>
              <p className="text-gray-700 leading-relaxed">
                This approach often leads to better outcomes and helps preserve important family relationships.
              </p>
            </div>
            <div className="bg-emerald-50 p-10 rounded-xl">
              <h3 className="text-2xl font-semibold mb-4 text-emerald-700">Strong When Necessary</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                While we prefer amicable solutions, we're prepared to be fierce advocates in court when your rights and interests require it.
              </p>
              <p className="text-gray-700 leading-relaxed">
                You can count on us to fight for what's fair and protect what matters most to you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">What Our Clients Say</h2>
            <div className="w-24 h-1 bg-emerald-600 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                text: "The team at Harmony Family Law helped me through the most difficult time of my life with compassion and professionalism. They truly cared about my children's well-being.",
                author: "Sarah M.",
                case: "Divorce & Custody"
              },
              {
                text: "I was impressed by their knowledge and dedication. They explained everything clearly and fought hard for a fair outcome. I couldn't have asked for better representation.",
                author: "Michael R.",
                case: "Property Division"
              },
              {
                text: "Their mediation services helped us reach an agreement without the stress and expense of court. We're grateful for their guidance during a challenging time.",
                author: "Jennifer & Tom L.",
                case: "Mediation"
              },
              {
                text: "Professional, responsive, and genuinely caring. They made a difficult process much easier to navigate. Highly recommend their services.",
                author: "David K.",
                case: "Child Support"
              }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-8 rounded-xl shadow-md">
                <p className="text-lg text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <div className="border-t border-emerald-200 pt-4">
                  <p className="font-semibold text-gray-900">— {testimonial.author}</p>
                  <p className="text-sm text-emerald-600">{testimonial.case}</p>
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
            <h2 className="text-4xl font-bold mb-4 text-gray-900">How We Work With You</h2>
            <div className="w-24 h-1 bg-emerald-600 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A clear, supportive process from start to finish
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Free Consultation",
                desc: "We meet to discuss your situation and explore your options at no cost"
              },
              {
                step: "2",
                title: "Strategy Planning",
                desc: "Together, we develop a personalized legal strategy for your case"
              },
              {
                step: "3",
                title: "Taking Action",
                desc: "We handle all legal proceedings while keeping you informed and supported"
              },
              {
                step: "4",
                title: "Resolution",
                desc: "We work toward the best possible outcome for you and your family"
              }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-emerald-600 text-white text-2xl font-bold rounded-full flex items-center justify-center mx-auto mb-6">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-20 bg-emerald-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Helpful Resources</h2>
            <div className="w-24 h-1 bg-emerald-600 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Information to help you understand family law matters
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Understanding Divorce in Massachusetts",
                excerpt: "A comprehensive guide to the divorce process, requirements, and what to expect...",
                category: "Divorce"
              },
              {
                title: "Child Custody: What Courts Consider",
                excerpt: "Learn about the factors judges evaluate when making custody decisions...",
                category: "Child Custody"
              },
              {
                title: "Preparing for Your First Consultation",
                excerpt: "What to bring and what questions to ask when meeting with a family law attorney...",
                category: "Getting Started"
              }
            ].map((article, i) => (
              <div key={i} className="bg-white p-8 rounded-xl hover:shadow-lg transition">
                <p className="text-emerald-600 text-sm font-semibold mb-2">{article.category}</p>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{article.title}</h3>
                <p className="text-gray-600 mb-4">{article.excerpt}</p>
                <a href="#" className="text-emerald-600 font-semibold hover:text-emerald-700">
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
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Common Questions</h2>
            <div className="w-24 h-1 bg-emerald-600 mx-auto"></div>
          </div>
          <div className="space-y-6">
            {[
              {
                q: "How much does a divorce cost?",
                a: "The cost varies depending on the complexity of your case and whether it's contested or uncontested. We offer transparent pricing and will discuss all costs during your free consultation. We also offer payment plans to make our services accessible."
              },
              {
                q: "How long does the divorce process take?",
                a: "In Massachusetts, an uncontested divorce typically takes 4-6 months, while contested divorces can take 12-18 months or longer. We work efficiently to move your case forward while ensuring your interests are protected."
              },
              {
                q: "Will I have to go to court?",
                a: "Not necessarily. Many family law matters can be resolved through mediation or negotiation. However, if court is necessary, we'll be there to represent you every step of the way."
              },
              {
                q: "How is child custody determined?",
                a: "Massachusetts courts make custody decisions based on the best interests of the child, considering factors like each parent's relationship with the child, stability, and ability to meet the child's needs. We help present your case effectively."
              }
            ].map((faq, i) => (
              <div key={i} className="bg-emerald-50 p-8 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-emerald-700">{faq.q}</h3>
                <p className="text-gray-700 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-emerald-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Take the Next Step?</h2>
          <p className="text-xl mb-10">
            Schedule your free consultation today and let us help you move forward
          </p>
          <Link href="/contact" className="inline-block bg-white text-emerald-600 px-12 py-4 rounded-lg font-semibold hover:bg-emerald-50 transition">
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}
