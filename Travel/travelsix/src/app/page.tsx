import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-br from-indigo-50 via-white to-pink-50">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-gradient-to-r from-indigo-600 to-pink-600 text-white px-6 py-2 rounded-full mb-6 font-bold">
                💻 Work From Anywhere
              </div>
              <h1 className="text-6xl md:text-7xl font-extrabold text-gray-900 mb-6">
                Live & Work<br />
                <span className="bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">Remotely</span>
              </h1>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                Join our global community of digital nomads. Work from stunning destinations with fast WiFi, coworking spaces, and like-minded professionals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/tours" className="bg-gradient-to-r from-indigo-600 to-pink-600 text-white px-8 py-4 rounded-full hover:shadow-lg transition text-center font-bold">
                  Browse Programs
                </Link>
                <Link href="/destinations" className="border-2 border-indigo-600 text-indigo-600 px-8 py-4 rounded-full hover:bg-indigo-50 transition text-center font-bold">
                  View Destinations
                </Link>
              </div>
            </div>
            <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80"
                alt="Digital Nomad"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Top Destinations */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold mb-4 text-gray-900">🌍 Top Nomad Destinations</h2>
            <p className="text-xl text-gray-600">Work from paradise with reliable WiFi</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&q=80", title: "Bali, Indonesia", wifi: "100 Mbps", cost: "$800/mo" },
              { img: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80", title: "Lisbon, Portugal", wifi: "200 Mbps", cost: "$1,200/mo" },
              { img: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80", title: "Medellín, Colombia", wifi: "150 Mbps", cost: "$900/mo" }
            ].map((dest, i) => (
              <div key={i} className="group relative aspect-square overflow-hidden rounded-3xl shadow-xl">
                <Image
                  src={dest.img}
                  alt={dest.title}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="text-white text-3xl font-bold mb-2">{dest.title}</h3>
                    <div className="flex justify-between items-center">
                      <span className="text-indigo-300 font-semibold">📶 {dest.wifi}</span>
                      <span className="text-pink-300 font-semibold">💰 {dest.cost}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-24 bg-gradient-to-br from-indigo-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold mb-4 text-gray-900">What's Included</h2>
            <p className="text-xl text-gray-600">Everything you need to work remotely</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: "💻", title: "Coworking Space", desc: "24/7 access to modern offices" },
              { icon: "📶", title: "High-Speed WiFi", desc: "100+ Mbps guaranteed" },
              { icon: "🏠", title: "Accommodation", desc: "Fully furnished apartments" },
              { icon: "👥", title: "Community", desc: "Network with other nomads" }
            ].map((feature, i) => (
              <div key={i} className="text-center p-6 bg-white rounded-3xl shadow-lg">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold mb-4 text-gray-900">Our Programs</h2>
            <p className="text-xl text-gray-600">Flexible durations for every lifestyle</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&q=80", title: "Bali Digital Nomad", duration: "1 Month", price: "$1,499" },
              { img: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80", title: "Lisbon Remote Work", duration: "3 Months", price: "$3,999" },
              { img: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80", title: "Medellín Coworking", duration: "2 Months", price: "$2,799" },
              { img: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=80", title: "Reykjavik Tech Hub", duration: "1 Month", price: "$1,999" }
            ].map((program, i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition">
                <div className="relative h-64">
                  <Image
                    src={program.img}
                    alt={program.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-bold mb-4 text-gray-900">{program.title}</h3>
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-gray-600">⏱️ {program.duration}</span>
                    <span className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">{program.price}</span>
                  </div>
                  <Link href="/contact" className="block w-full bg-gradient-to-r from-indigo-600 to-pink-600 text-white px-6 py-3 rounded-full hover:shadow-lg transition text-center font-bold">
                    Apply Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-indigo-400 to-pink-400 bg-clip-text text-transparent">Why Nomad Hub?</h2>
            <p className="text-xl text-gray-400">Join thousands of remote workers worldwide</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "🌐", title: "Global Network", desc: "Connect with 10,000+ digital nomads" },
              { icon: "💼", title: "Career Growth", desc: "Workshops, events, and mentorship" },
              { icon: "🎯", title: "Productivity", desc: "Dedicated workspaces and routines" }
            ].map((benefit, i) => (
              <div key={i} className="bg-gray-800 p-8 rounded-3xl">
                <div className="text-6xl mb-4">{benefit.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-indigo-400">{benefit.title}</h3>
                <p className="text-gray-400 leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold mb-4 text-gray-900">What Nomads Say</h2>
            <p className="text-xl text-gray-600">Real experiences from our community</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Alex Chen, Developer", text: "Best decision ever! Working from Bali while building my startup was incredible." },
              { name: "Maria Santos, Designer", text: "The community and coworking spaces made it so easy to stay productive." },
              { name: "Tom Wilson, Marketer", text: "I've worked from 5 countries this year. Nomad Hub makes it seamless!" }
            ].map((review, i) => (
              <div key={i} className="bg-gradient-to-br from-indigo-50 to-pink-50 p-8 rounded-3xl shadow-lg">
                <p className="text-lg text-gray-700 mb-6 italic">"{review.text}"</p>
                <p className="font-bold text-gray-900">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-indigo-600 to-pink-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-extrabold text-white mb-6">Ready to Go Remote?</h2>
          <p className="text-xl text-indigo-100 mb-12">
            Join our next cohort and start your digital nomad journey
          </p>
          <Link href="/contact" className="inline-block bg-white text-indigo-600 px-12 py-4 rounded-full hover:shadow-lg transition font-bold text-lg">
            Apply Now 💻
          </Link>
        </div>
      </section>
    </div>
  );
}
