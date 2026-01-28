import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center bg-gradient-to-br from-teal-50 via-white to-orange-50">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block bg-teal-100 text-teal-700 px-4 py-2 rounded-full font-semibold mb-4">
              🌎 Multilingual Services Available
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900 leading-tight">
              Your Path to the <span className="text-teal-600">American Dream</span> Starts Here
            </h1>
            <p className="text-xl mb-8 text-gray-600 leading-relaxed">
              Compassionate immigration attorneys dedicated to reuniting families and building brighter futures
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="bg-teal-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-teal-700 transition text-center shadow-lg">
                Free Consultation
              </Link>
              <Link href="/practice-areas" className="border-2 border-teal-600 text-teal-600 px-8 py-4 rounded-full font-semibold hover:bg-teal-50 transition text-center">
                Our Services
              </Link>
            </div>
            <p className="mt-6 text-gray-500 italic">Se habla español • Falamos português • Kreyòl Ayisyen</p>
          </div>
          <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1569098644584-210bcd375b59?w=800&q=80"
              alt="Immigration Success"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">How We Can Help You</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-600 to-orange-500 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive immigration legal services for individuals and families
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: "🛂",
                title: "Family Immigration",
                desc: "Reunite with your loved ones through family-based visas and petitions"
              },
              {
                icon: "💼",
                title: "Employment Visas",
                desc: "Work permits, H-1B, L-1, and employment-based green cards"
              },
              {
                icon: "🎓",
                title: "Student Visas",
                desc: "F-1 visas and OPT extensions for international students"
              },
              {
                icon: "🇺🇸",
                title: "Citizenship",
                desc: "Naturalization and citizenship application assistance"
              },
              {
                icon: "🛡️",
                title: "Deportation Defense",
                desc: "Aggressive representation in removal proceedings"
              },
              {
                icon: "🏠",
                title: "Asylum & Refugee",
                desc: "Protection for those fleeing persecution"
              }
            ].map((service, i) => (
              <div key={i} className="bg-gradient-to-br from-teal-50 to-orange-50 p-8 rounded-2xl hover:shadow-xl transition">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.desc}</p>
                <Link href="/practice-areas" className="text-teal-600 font-semibold hover:text-teal-700">
                  Learn More →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-teal-700 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Families Trust Us</h2>
            <div className="w-24 h-1 bg-orange-400 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: "15+", label: "Years Experience" },
              { number: "5000+", label: "Cases Approved" },
              { number: "98%", label: "Success Rate" },
              { number: "50+", label: "Countries Represented" }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-5xl font-bold mb-2 text-orange-400">{stat.number}</div>
                <div className="text-teal-100">{stat.label}</div>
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
            <div className="w-24 h-1 bg-gradient-to-r from-teal-600 to-orange-500 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We understand that immigration is about more than paperwork—it's about families, dreams, and futures
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-teal-50 to-white p-10 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold mb-4 text-teal-700">Personalized Attention</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Every immigration case is unique. We take the time to understand your story, your goals, and your concerns. You'll work directly with experienced attorneys who care about your success.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We keep you informed every step of the way, explaining complex immigration law in clear, understandable terms.
              </p>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-white p-10 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold mb-4 text-orange-600">Multilingual Support</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                We speak your language—literally. Our team provides services in Spanish, Portuguese, Haitian Creole, and more, ensuring clear communication throughout your case.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Cultural sensitivity and understanding are at the heart of everything we do.
              </p>
            </div>
            <div className="bg-gradient-to-br from-teal-50 to-white p-10 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold mb-4 text-teal-700">Proven Results</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                With over 5,000 successful cases and a 98% approval rate, we have the experience and expertise to handle even the most complex immigration matters.
              </p>
              <p className="text-gray-700 leading-relaxed">
                From family reunification to deportation defense, we fight for the best possible outcome.
              </p>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-white p-10 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold mb-4 text-orange-600">Affordable Services</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                We believe everyone deserves quality legal representation. We offer flexible payment plans and transparent pricing with no hidden fees.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Free consultations help you understand your options before making any commitment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-gradient-to-br from-teal-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Success Stories</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-600 to-orange-500 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                text: "After 8 years of separation, New Horizons helped reunite our family. My wife and children are finally here with me. Thank you for making our dream come true!",
                author: "Carlos M.",
                case: "Family Reunification",
                flag: "🇲🇽"
              },
              {
                text: "I was facing deportation and didn't know what to do. The attorneys fought for me and won my case. I can stay with my American children. Forever grateful.",
                author: "Maria S.",
                case: "Deportation Defense",
                flag: "🇸🇻"
              },
              {
                text: "They helped me get my green card through my employer. The process was smooth and they answered all my questions. Highly professional team!",
                author: "Raj P.",
                case: "Employment-Based Green Card",
                flag: "🇮🇳"
              },
              {
                text: "Becoming a U.S. citizen was my lifelong dream. New Horizons made it happen! The team was patient, kind, and incredibly knowledgeable.",
                author: "Ana L.",
                case: "Naturalization",
                flag: "🇧🇷"
              }
            ].map((story, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="text-4xl mb-4">{story.flag}</div>
                <p className="text-lg text-gray-700 mb-4 italic">"{story.text}"</p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-bold text-gray-900">{story.author}</p>
                  <p className="text-sm text-teal-600 font-semibold">{story.case}</p>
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
            <div className="w-24 h-1 bg-gradient-to-r from-teal-600 to-orange-500 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A clear, supportive process from consultation to approval
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Free Consultation",
                desc: "We meet to discuss your immigration goals and evaluate your case"
              },
              {
                step: "2",
                title: "Case Preparation",
                desc: "We gather documents and prepare your application with attention to detail"
              },
              {
                step: "3",
                title: "Filing & Follow-up",
                desc: "We submit your case and handle all communication with immigration authorities"
              },
              {
                step: "4",
                title: "Success!",
                desc: "We celebrate with you when your case is approved and your dreams become reality"
              }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-teal-600 to-orange-500 text-white text-3xl font-bold rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Immigration Resources */}
      <section className="py-20 bg-gradient-to-br from-teal-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Immigration Resources</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-teal-600 to-orange-500 mx-auto mb-4"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Helpful information to guide you through the immigration process
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Understanding Family-Based Immigration",
                excerpt: "Learn about the different ways to bring family members to the United States...",
                category: "Family Immigration"
              },
              {
                title: "What to Do If You're Facing Deportation",
                excerpt: "Important steps to take and your legal rights in removal proceedings...",
                category: "Deportation Defense"
              },
              {
                title: "Path to U.S. Citizenship",
                excerpt: "Requirements, timeline, and process for becoming a naturalized citizen...",
                category: "Citizenship"
              }
            ].map((article, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl hover:shadow-xl transition">
                <p className="text-teal-600 text-sm font-bold mb-2">{article.category}</p>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{article.title}</h3>
                <p className="text-gray-600 mb-4">{article.excerpt}</p>
                <a href="#" className="text-teal-600 font-semibold hover:text-teal-700">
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
            <div className="w-24 h-1 bg-gradient-to-r from-teal-600 to-orange-500 mx-auto"></div>
          </div>
          <div className="space-y-6">
            {[
              {
                q: "How long does the immigration process take?",
                a: "Processing times vary depending on the type of case and current USCIS workload. Family-based petitions can take 6 months to several years, while employment visas may process in 3-12 months. We'll provide realistic timelines during your consultation."
              },
              {
                q: "How much do your services cost?",
                a: "Our fees depend on the complexity of your case. We offer transparent pricing with no hidden fees and flexible payment plans. Free consultations help you understand costs before committing."
              },
              {
                q: "Can you help if I'm undocumented?",
                a: "Yes. We help undocumented individuals explore all available options, including family petitions, asylum, DACA, and deportation defense. Your consultation is confidential."
              },
              {
                q: "Do you speak my language?",
                a: "We provide services in Spanish, Portuguese, Haitian Creole, and other languages. Our multilingual team ensures clear communication throughout your case."
              }
            ].map((faq, i) => (
              <div key={i} className="bg-gradient-to-br from-teal-50 to-orange-50 p-8 rounded-2xl">
                <h3 className="text-xl font-bold mb-3 text-teal-700">{faq.q}</h3>
                <p className="text-gray-700 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-orange-500 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl mb-10">
            Schedule your free consultation today and take the first step toward your American dream
          </p>
          <Link href="/contact" className="inline-block bg-white text-teal-600 px-12 py-4 rounded-full font-bold hover:bg-gray-100 transition shadow-lg">
            Get Started Today
          </Link>
        </div>
      </section>
    </div>
  );
}
