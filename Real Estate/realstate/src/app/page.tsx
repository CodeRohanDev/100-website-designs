import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center">
        <Image src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80" alt="Luxury Home" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-slate-900/70"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6">Luxury<br /><span className="text-amber-500">Living</span></h1>
          <p className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl">Exclusive properties for those who demand the finest in life</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/properties" className="bg-amber-500 text-slate-900 px-10 py-4 font-bold hover:bg-amber-600 transition text-center">VIEW PROPERTIES</Link>
            <Link href="/contact" className="border-2 border-white text-white px-10 py-4 font-bold hover:bg-white hover:text-slate-900 transition text-center">SCHEDULE VIEWING</Link>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-slate-900">Featured Properties</h2>
            <p className="text-xl text-gray-600">Handpicked luxury estates</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80", title: "Manhattan Penthouse", price: "$12.5M", beds: "4", baths: "5", sqft: "4,500" },
              { img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80", title: "Beverly Hills Estate", price: "$18.9M", beds: "6", baths: "7", sqft: "8,200" },
              { img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80", title: "Miami Beach Villa", price: "$9.2M", beds: "5", baths: "6", sqft: "6,100" }
            ].map((prop, i) => (
              <div key={i} className="bg-white rounded-lg overflow-hidden shadow-xl hover:shadow-2xl transition">
                <div className="relative h-64">
                  <Image src={prop.img} alt={prop.title} fill className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-slate-900">{prop.title}</h3>
                  <p className="text-3xl font-bold text-amber-500 mb-4">{prop.price}</p>
                  <div className="flex gap-4 text-gray-600 mb-4">
                    <span>🛏️ {prop.beds} Beds</span>
                    <span>🚿 {prop.baths} Baths</span>
                  </div>
                  <p className="text-gray-600">📐 {prop.sqft} sq ft</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Property Types */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-slate-900">Property Types</h2>
            <p className="text-xl text-gray-600">Discover your perfect home</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80", title: "Penthouses", desc: "Sky-high luxury with panoramic views" },
              { img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=80", title: "Estates", desc: "Sprawling properties with private grounds" },
              { img: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=800&q=80", title: "Waterfront", desc: "Exclusive beachfront and lakeside homes" },
              { img: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80", title: "Modern Villas", desc: "Contemporary architecture and design" }
            ].map((type, i) => (
              <div key={i} className="relative h-80 overflow-hidden rounded-lg shadow-xl group">
                <Image src={type.img} alt={type.title} fill className="object-cover group-hover:scale-105 transition duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="text-white text-3xl font-bold mb-2">{type.title}</h3>
                    <p className="text-gray-300">{type.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-amber-500">Why Choose Prime Properties</h2>
            <p className="text-xl text-gray-300">Excellence in luxury real estate</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: "🏆", title: "25+ Years", desc: "Industry experience" },
              { icon: "💎", title: "Exclusive", desc: "Premium listings" },
              { icon: "🤝", title: "Personal", desc: "White-glove service" },
              { icon: "🌍", title: "Global", desc: "Worldwide network" }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="text-6xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-2 text-amber-500">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Luxury Amenities */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-slate-900">Luxury Amenities</h2>
            <p className="text-xl text-gray-600">Premium features in every property</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: "🏊", title: "Infinity Pools" },
              { icon: "🎬", title: "Home Theaters" },
              { icon: "🍷", title: "Wine Cellars" },
              { icon: "🏋️", title: "Private Gyms" },
              { icon: "🎨", title: "Art Studios" },
              { icon: "🚗", title: "Car Elevators" },
              { icon: "🌳", title: "Landscaped Gardens" },
              { icon: "🔒", title: "Smart Security" }
            ].map((amenity, i) => (
              <div key={i} className="text-center p-6 bg-white rounded-lg shadow-lg">
                <div className="text-5xl mb-3">{amenity.icon}</div>
                <h3 className="text-lg font-bold text-slate-900">{amenity.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Neighborhoods */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-slate-900">Prime Locations</h2>
            <p className="text-xl text-gray-600">Exclusive neighborhoods worldwide</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Manhattan", properties: "45 Properties", avgPrice: "$15M" },
              { name: "Beverly Hills", properties: "38 Properties", avgPrice: "$22M" },
              { name: "Miami Beach", properties: "52 Properties", avgPrice: "$12M" },
              { name: "Malibu", properties: "29 Properties", avgPrice: "$28M" },
              { name: "Aspen", properties: "34 Properties", avgPrice: "$18M" },
              { name: "The Hamptons", properties: "41 Properties", avgPrice: "$16M" }
            ].map((location, i) => (
              <div key={i} className="bg-gray-50 p-8 rounded-lg shadow-lg hover:shadow-xl transition">
                <h3 className="text-2xl font-bold mb-3 text-slate-900">{location.name}</h3>
                <p className="text-gray-600 mb-2">{location.properties}</p>
                <p className="text-amber-500 font-bold text-xl">Avg: {location.avgPrice}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-amber-500">Client Testimonials</h2>
            <p className="text-xl text-gray-300">What our clients say</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Robert & Elizabeth Chen", text: "Prime Properties found us the perfect Manhattan penthouse. Their service was impeccable from start to finish." },
              { name: "Michael Davidson", text: "The team's knowledge of luxury real estate is unmatched. They made our Beverly Hills purchase seamless." },
              { name: "Sarah Williams", text: "Outstanding professionalism and attention to detail. They truly understand the luxury market." }
            ].map((review, i) => (
              <div key={i} className="bg-slate-800 p-8 rounded-lg">
                <div className="text-amber-500 text-3xl mb-4">⭐⭐⭐⭐⭐</div>
                <p className="text-gray-300 mb-6 italic">"{review.text}"</p>
                <p className="font-bold text-amber-500">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "$2.5B+", label: "Properties Sold" },
              { number: "500+", label: "Happy Clients" },
              { number: "25+", label: "Years Experience" },
              { number: "98%", label: "Client Satisfaction" }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-5xl font-bold text-amber-500 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-amber-500">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold text-slate-900 mb-6">Find Your Dream Home</h2>
          <p className="text-xl text-slate-800 mb-12">Let us help you discover the perfect property</p>
          <Link href="/contact" className="inline-block bg-slate-900 text-amber-500 px-12 py-4 font-bold hover:bg-slate-800 transition">CONTACT US</Link>
        </div>
      </section>
    </div>
  );
}
