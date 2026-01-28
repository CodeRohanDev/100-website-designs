import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="relative h-screen flex items-center bg-gray-900">
        <Image src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80" alt="Commercial Building" fill className="object-cover opacity-40" priority />
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6">Commercial<br /><span className="text-emerald-500">Investments</span></h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl">Strategic real estate investments with proven ROI. Build your commercial portfolio today.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/properties" className="bg-emerald-500 text-gray-900 px-10 py-4 font-bold hover:bg-emerald-600 transition text-center">VIEW OPPORTUNITIES</Link>
            <Link href="/contact" className="border-2 border-emerald-500 text-emerald-500 px-10 py-4 font-bold hover:bg-emerald-500 hover:text-gray-900 transition text-center">SCHEDULE CONSULTATION</Link>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Investment Opportunities</h2>
            <p className="text-xl text-gray-600">Premium commercial properties</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80", title: "Downtown Office Tower", price: "$45M", cap: "6.2%", sqft: "250,000" },
              { img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80", title: "Tech Campus", price: "$62M", cap: "5.8%", sqft: "380,000" },
              { img: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80", title: "Retail Complex", price: "$28M", cap: "7.1%", sqft: "180,000" }
            ].map((prop, i) => (
              <div key={i} className="bg-gray-900 rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition border-2 border-emerald-500">
                <div className="relative h-64">
                  <Image src={prop.img} alt={prop.title} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-white">{prop.title}</h3>
                  <p className="text-3xl font-bold text-emerald-500 mb-4">{prop.price}</p>
                  <div className="grid grid-cols-2 gap-4 text-gray-400">
                    <div><span className="text-emerald-500 font-bold">{prop.cap}</span> Cap Rate</div>
                    <div><span className="text-emerald-500 font-bold">{prop.sqft}</span> SF</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Property Types */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-emerald-500">Asset Classes</h2>
            <p className="text-xl text-gray-400">Diversified commercial real estate portfolio</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80", title: "Office Buildings", desc: "Class A office spaces in prime locations" },
              { img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80", title: "Industrial", desc: "Warehouses and distribution centers" },
              { img: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80", title: "Retail", desc: "Shopping centers and mixed-use developments" },
              { img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80", title: "Multifamily", desc: "Apartment complexes and residential towers" }
            ].map((type, i) => (
              <div key={i} className="relative h-80 overflow-hidden rounded-lg border-2 border-emerald-500 group">
                <Image src={type.img} alt={type.title} fill className="object-cover group-hover:scale-105 transition duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/70 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="text-white text-3xl font-bold mb-2">{type.title}</h3>
                    <p className="text-emerald-400">{type.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Invest */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Why Capital Investments</h2>
            <p className="text-xl text-gray-600">Proven track record in commercial real estate</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: "📈", title: "Strong Returns", desc: "Average 8.5% annual ROI" },
              { icon: "🏢", title: "$2B+ Portfolio", desc: "Managed assets" },
              { icon: "🎯", title: "Strategic", desc: "Prime locations only" },
              { icon: "🤝", title: "Full Service", desc: "End-to-end management" }
            ].map((item, i) => (
              <div key={i} className="text-center p-6 bg-gray-900 rounded-lg border-2 border-emerald-500">
                <div className="text-6xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-2 text-emerald-500">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Markets */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Key Markets</h2>
            <p className="text-xl text-gray-600">Strategic presence in major metros</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { city: "New York", properties: "28 Properties", value: "$850M" },
              { city: "San Francisco", properties: "22 Properties", value: "$720M" },
              { city: "Chicago", properties: "19 Properties", value: "$580M" },
              { city: "Los Angeles", properties: "25 Properties", value: "$690M" },
              { city: "Boston", properties: "16 Properties", value: "$480M" },
              { city: "Seattle", properties: "14 Properties", value: "$420M" }
            ].map((market, i) => (
              <div key={i} className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-emerald-500">
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{market.city}</h3>
                <p className="text-gray-600 mb-2">{market.properties}</p>
                <p className="text-emerald-600 font-bold text-xl">{market.value} AUM</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Calculator */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold mb-4 text-emerald-500">ROI Calculator</h2>
            <p className="text-xl text-gray-400">Estimate your investment returns</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-8 border-2 border-emerald-500">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div>
                <label className="block text-sm font-bold mb-2 text-emerald-500">Investment Amount</label>
                <input type="text" placeholder="$5,000,000" className="w-full px-4 py-3 bg-gray-700 border-2 border-gray-600 rounded-lg focus:outline-none focus:border-emerald-500 text-white" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2 text-emerald-500">Cap Rate</label>
                <input type="text" placeholder="7.5%" className="w-full px-4 py-3 bg-gray-700 border-2 border-gray-600 rounded-lg focus:outline-none focus:border-emerald-500 text-white" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2 text-emerald-500">Hold Period (Years)</label>
                <input type="text" placeholder="10" className="w-full px-4 py-3 bg-gray-700 border-2 border-gray-600 rounded-lg focus:outline-none focus:border-emerald-500 text-white" />
              </div>
            </div>
            <button className="w-full bg-emerald-500 text-gray-900 px-8 py-4 rounded-lg hover:bg-emerald-600 transition font-bold text-lg">
              Calculate Returns
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "$2.5B", label: "Assets Under Management" },
              { number: "150+", label: "Properties" },
              { number: "8.5%", label: "Average ROI" },
              { number: "25+", label: "Years Experience" }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-5xl font-bold text-emerald-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-emerald-500">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">Start Investing Today</h2>
          <p className="text-xl text-gray-800 mb-12">Schedule a consultation with our investment team</p>
          <Link href="/contact" className="inline-block bg-gray-900 text-emerald-500 px-12 py-4 font-bold hover:bg-gray-800 transition">CONTACT US</Link>
        </div>
      </section>
    </div>
  );
}
