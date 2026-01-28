import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative h-screen flex items-center">
        <Image src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1920&q=80" alt="Urban Living" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-violet-950/90 to-violet-950/50"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <h1 className="text-7xl md:text-9xl font-bold text-white mb-6">Live<br /><span className="text-cyan-400">Urban</span></h1>
          <p className="text-2xl md:text-3xl text-gray-200 mb-10 max-w-2xl">Modern condos and apartments in the heart of the city. Your urban lifestyle starts here.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/properties" className="bg-cyan-400 text-violet-950 px-10 py-4 font-bold hover:bg-cyan-300 transition text-center text-lg">EXPLORE PROPERTIES</Link>
            <Link href="/contact" className="border-2 border-cyan-400 text-cyan-400 px-10 py-4 font-bold hover:bg-cyan-400 hover:text-violet-950 transition text-center text-lg">SCHEDULE TOUR</Link>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-bold mb-4 text-violet-950">Featured Residences</h2>
            <p className="text-xl text-gray-600">Luxury living in prime locations</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80", title: "Skyline Tower", location: "Downtown", price: "$850K", beds: "2-3", sqft: "1,200-1,800" },
              { img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80", title: "The Metropolitan", location: "Financial District", price: "$1.2M", beds: "3-4", sqft: "2,000-2,800" },
              { img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80", title: "Urban Oasis", location: "Arts District", price: "$650K", beds: "1-2", sqft: "900-1,400" }
            ].map((prop, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition group">
                <div className="relative h-72 overflow-hidden">
                  <Image src={prop.img} alt={prop.title} fill className="object-cover group-hover:scale-110 transition duration-700" />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-violet-950">{prop.title}</h3>
                  <p className="text-cyan-600 mb-4">📍 {prop.location}</p>
                  <p className="text-3xl font-bold text-violet-950 mb-4">From {prop.price}</p>
                  <div className="flex justify-between text-gray-600 mb-4">
                    <span>🛏️ {prop.beds} Beds</span>
                    <span>📐 {prop.sqft} SF</span>
                  </div>
                  <Link href="/properties" className="block w-full bg-violet-950 text-cyan-400 text-center py-3 rounded-lg font-bold hover:bg-violet-900 transition">
                    VIEW DETAILS
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lifestyle */}
      <section className="py-24 bg-violet-950 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-bold mb-4 text-cyan-400">Urban Lifestyle</h2>
            <p className="text-xl text-gray-300">Everything you need, steps from your door</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80", title: "Dining & Nightlife", desc: "World-class restaurants and entertainment" },
              { img: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&q=80", title: "Shopping", desc: "Boutiques, markets, and retail therapy" },
              { img: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80", title: "Fitness & Wellness", desc: "Gyms, yoga studios, and parks" },
              { img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80", title: "Work & Co-working", desc: "Modern offices and collaborative spaces" }
            ].map((item, i) => (
              <div key={i} className="relative h-80 overflow-hidden rounded-2xl group">
                <Image src={item.img} alt={item.title} fill className="object-cover group-hover:scale-105 transition duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-violet-950 via-violet-950/70 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="text-white text-3xl font-bold mb-2">{item.title}</h3>
                    <p className="text-cyan-400">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-bold mb-4 text-violet-950">Premium Amenities</h2>
            <p className="text-xl text-gray-600">Resort-style living in the city</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: "🏊", title: "Rooftop Pool", desc: "Infinity edge with city views" },
              { icon: "💪", title: "Fitness Center", desc: "24/7 state-of-the-art gym" },
              { icon: "🎮", title: "Game Lounge", desc: "Entertainment & social space" },
              { icon: "🐕", title: "Pet Spa", desc: "Grooming & play area" },
              { icon: "🚗", title: "Valet Parking", desc: "Secure underground garage" },
              { icon: "📦", title: "Concierge", desc: "24/7 package & services" },
              { icon: "🌿", title: "Sky Garden", desc: "Private outdoor terraces" },
              { icon: "🎬", title: "Theater Room", desc: "Private screening lounge" }
            ].map((amenity, i) => (
              <div key={i} className="text-center p-6 bg-gray-50 rounded-2xl hover:bg-violet-50 transition">
                <div className="text-6xl mb-4">{amenity.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-violet-950">{amenity.title}</h3>
                <p className="text-gray-600 text-sm">{amenity.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Neighborhoods */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-bold mb-4 text-violet-950">Prime Locations</h2>
            <p className="text-xl text-gray-600">Live in the city's most vibrant neighborhoods</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Downtown Core", properties: "12 Buildings", transit: "5 min walk" },
              { name: "Financial District", properties: "8 Buildings", transit: "2 min walk" },
              { name: "Arts District", properties: "10 Buildings", transit: "8 min walk" },
              { name: "Waterfront", properties: "6 Buildings", transit: "10 min walk" },
              { name: "Tech Hub", properties: "9 Buildings", transit: "3 min walk" },
              { name: "Historic Quarter", properties: "7 Buildings", transit: "6 min walk" }
            ].map((hood, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
                <h3 className="text-2xl font-bold mb-3 text-violet-950">{hood.name}</h3>
                <p className="text-gray-600 mb-2">🏢 {hood.properties}</p>
                <p className="text-cyan-600 font-semibold">🚇 {hood.transit} to transit</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-24 bg-violet-950 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-6xl font-bold mb-4 text-cyan-400">Why Urban Living</h2>
            <p className="text-xl text-gray-300">The smart choice for city dwellers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "🏙️", title: "Prime Locations", desc: "Walk to work, dining, and entertainment. Live where it matters." },
              { icon: "✨", title: "Modern Design", desc: "Contemporary architecture with high-end finishes and smart home tech." },
              { icon: "🤝", title: "Full Service", desc: "24/7 concierge, maintenance, and property management at your service." },
              { icon: "💰", title: "Investment Value", desc: "Urban properties appreciate faster. Build equity in prime real estate." },
              { icon: "🌱", title: "Sustainable", desc: "LEED-certified buildings with eco-friendly features and green spaces." },
              { icon: "👥", title: "Community", desc: "Connect with like-minded residents through events and shared spaces." }
            ].map((item, i) => (
              <div key={i} className="bg-violet-900 p-8 rounded-2xl hover:bg-violet-800 transition">
                <div className="text-6xl mb-4">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-cyan-400">{item.title}</h3>
                <p className="text-gray-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "50+", label: "Buildings" },
              { number: "5,000+", label: "Happy Residents" },
              { number: "98%", label: "Occupancy Rate" },
              { number: "15+", label: "Years Experience" }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-6xl font-bold text-cyan-500 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-semibold text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Virtual Tour CTA */}
      <section className="py-24 bg-gradient-to-r from-violet-950 to-violet-800">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-6xl font-bold text-white mb-6">Take a Virtual Tour</h2>
          <p className="text-xl text-gray-300 mb-12">Explore our properties from the comfort of your home</p>
          <Link href="/properties" className="inline-block bg-cyan-400 text-violet-950 px-12 py-4 font-bold hover:bg-cyan-300 transition text-lg">
            START TOUR
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-cyan-400">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-6xl font-bold text-violet-950 mb-6">Ready to Move In?</h2>
          <p className="text-xl text-violet-900 mb-12">Schedule a tour and discover your new urban home</p>
          <Link href="/contact" className="inline-block bg-violet-950 text-cyan-400 px-12 py-4 font-bold hover:bg-violet-900 transition text-lg">
            CONTACT US TODAY
          </Link>
        </div>
      </section>
    </div>
  );
}
