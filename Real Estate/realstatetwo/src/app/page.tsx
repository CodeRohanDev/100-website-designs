import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-orange-50">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-teal-100 text-teal-700 px-6 py-2 rounded-full mb-6 font-bold">
                🏡 First-Time Homebuyers Welcome!
              </div>
              <h1 className="text-6xl md:text-7xl font-extrabold text-gray-900 mb-6">
                Your Dream<br />
                <span className="bg-gradient-to-r from-teal-600 to-orange-500 bg-clip-text text-transparent">Home Awaits</span>
              </h1>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                We make buying your first home simple, affordable, and stress-free. Let's find the perfect place for you! 🎉
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/properties" className="bg-gradient-to-r from-teal-600 to-teal-700 text-white px-8 py-4 rounded-full hover:shadow-lg transition text-center font-bold">
                  Browse Homes
                </Link>
                <Link href="/contact" className="border-2 border-teal-600 text-teal-600 px-8 py-4 rounded-full hover:bg-teal-50 transition text-center font-bold">
                  Get Started
                </Link>
              </div>
            </div>
            <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
              <Image src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80" alt="Happy Family" fill className="object-cover" priority />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Homes */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold mb-4 text-gray-900">🏠 Affordable Homes</h2>
            <p className="text-xl text-gray-600">Perfect starter homes for first-time buyers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80", title: "Cozy Suburban Home", price: "$285K", beds: "3", baths: "2", sqft: "1,450" },
              { img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80", title: "Modern Townhouse", price: "$320K", beds: "3", baths: "2.5", sqft: "1,650" },
              { img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80", title: "Charming Bungalow", price: "$265K", beds: "2", baths: "2", sqft: "1,200" }
            ].map((prop, i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition">
                <div className="relative h-64">
                  <Image src={prop.img} alt={prop.title} fill className="object-cover" />
                  <div className="absolute top-4 right-4 bg-orange-500 text-white px-4 py-2 rounded-full font-bold">
                    New Listing!
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-gray-900">{prop.title}</h3>
                  <p className="text-3xl font-bold text-teal-600 mb-4">{prop.price}</p>
                  <div className="grid grid-cols-3 gap-2 text-sm text-gray-600 mb-4">
                    <div className="text-center bg-teal-50 py-2 rounded-lg">
                      <div className="font-bold text-teal-600">{prop.beds}</div>
                      <div>Beds</div>
                    </div>
                    <div className="text-center bg-orange-50 py-2 rounded-lg">
                      <div className="font-bold text-orange-600">{prop.baths}</div>
                      <div>Baths</div>
                    </div>
                    <div className="text-center bg-teal-50 py-2 rounded-lg">
                      <div className="font-bold text-teal-600">{prop.sqft}</div>
                      <div>Sq Ft</div>
                    </div>
                  </div>
                  <Link href="/contact" className="block w-full bg-gradient-to-r from-teal-600 to-orange-500 text-white px-6 py-3 rounded-full hover:shadow-lg transition text-center font-bold">
                    Schedule Tour
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold mb-4 text-gray-900">How It Works</h2>
            <p className="text-xl text-gray-600">Your path to homeownership in 4 easy steps</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "1", icon: "🔍", title: "Browse Homes", desc: "Explore our curated listings" },
              { step: "2", icon: "💰", title: "Get Pre-Approved", desc: "Know your budget instantly" },
              { step: "3", icon: "🏠", title: "Tour & Choose", desc: "Visit your favorite homes" },
              { step: "4", icon: "🎉", title: "Move In!", desc: "Get your keys and celebrate" }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="bg-gradient-to-br from-teal-100 to-orange-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-bold text-teal-600">
                  {item.step}
                </div>
                <div className="text-6xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gradient-to-br from-teal-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold mb-4 text-gray-900">Why HomeStart?</h2>
            <p className="text-xl text-gray-600">We're here to help you every step of the way</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "💵", title: "Low Down Payments", desc: "Programs starting at just 3% down" },
              { icon: "📚", title: "Free Education", desc: "First-time buyer workshops & guides" },
              { icon: "🤝", title: "Expert Support", desc: "Dedicated agents who care" },
              { icon: "⚡", title: "Fast Process", desc: "Close in as little as 30 days" },
              { icon: "🎁", title: "Buyer Incentives", desc: "Closing cost assistance available" },
              { icon: "📱", title: "Easy Tools", desc: "Mobile app for home searching" }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-lg text-center">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Neighborhoods */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold mb-4 text-gray-900">Popular Neighborhoods</h2>
            <p className="text-xl text-gray-600">Great communities for first-time buyers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80", name: "Riverside District", homes: "45 Homes", avgPrice: "$295K" },
              { img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80", name: "Maple Grove", homes: "38 Homes", avgPrice: "$310K" },
              { img: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=800&q=80", name: "Sunset Hills", homes: "52 Homes", avgPrice: "$285K" },
              { img: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80", name: "Oak Park", homes: "41 Homes", avgPrice: "$275K" }
            ].map((area, i) => (
              <div key={i} className="relative h-80 overflow-hidden rounded-3xl shadow-xl group">
                <Image src={area.img} alt={area.name} fill className="object-cover group-hover:scale-105 transition duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="text-white text-3xl font-bold mb-2">{area.name}</h3>
                    <div className="flex justify-between items-center">
                      <span className="text-teal-300 font-semibold">{area.homes}</span>
                      <span className="text-orange-300 font-semibold">Avg: {area.avgPrice}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="py-24 bg-gradient-to-r from-teal-600 to-orange-500 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-extrabold mb-6">💰 Mortgage Calculator</h2>
          <p className="text-xl mb-12 text-teal-50">
            See what you can afford with our easy calculator
          </p>
          <div className="bg-white rounded-3xl p-8 text-gray-900">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div>
                <label className="block text-sm font-bold mb-2 text-gray-700">Home Price</label>
                <input type="text" placeholder="$300,000" className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-teal-500" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2 text-gray-700">Down Payment</label>
                <input type="text" placeholder="$15,000" className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-teal-500" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2 text-gray-700">Interest Rate</label>
                <input type="text" placeholder="6.5%" className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:border-teal-500" />
              </div>
            </div>
            <button className="w-full bg-gradient-to-r from-teal-600 to-orange-500 text-white px-8 py-4 rounded-full hover:shadow-lg transition font-bold text-lg">
              Calculate Payment
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold mb-4 text-gray-900">Happy Homeowners</h2>
            <p className="text-xl text-gray-600">Real stories from first-time buyers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah & Mike", age: "28 & 30", text: "HomeStart made buying our first home so easy! We closed in just 35 days!" },
              { name: "Jessica Chen", age: "26", text: "As a single buyer, I was nervous. The team guided me through everything. Love my new place!" },
              { name: "The Rodriguez Family", age: "32 & 33", text: "We thought we couldn't afford a home. HomeStart showed us programs we qualified for!" }
            ].map((review, i) => (
              <div key={i} className="bg-gradient-to-br from-teal-50 to-orange-50 p-8 rounded-3xl shadow-lg">
                <div className="text-4xl mb-4">🏡</div>
                <p className="text-lg text-gray-700 mb-6 italic">"{review.text}"</p>
                <p className="font-bold text-gray-900">{review.name}</p>
                <p className="text-gray-600 text-sm">Ages {review.age}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "2,500+", label: "First-Time Buyers Helped" },
              { number: "95%", label: "Customer Satisfaction" },
              { number: "$285K", label: "Average Home Price" },
              { number: "35", label: "Days to Close" }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-5xl font-bold text-teal-400 mb-2">{stat.number}</div>
                <div className="text-gray-400 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-br from-teal-50 to-orange-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-extrabold text-gray-900 mb-6">Ready to Buy Your First Home? 🎉</h2>
          <p className="text-xl text-gray-600 mb-12">
            Let's make your homeownership dreams come true!
          </p>
          <Link href="/contact" className="inline-block bg-gradient-to-r from-teal-600 to-orange-500 text-white px-12 py-4 rounded-full hover:shadow-lg transition font-bold text-lg">
            Get Started Today
          </Link>
        </div>
      </section>
    </div>
  );
}
