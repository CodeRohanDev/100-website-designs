import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center">
        <Image
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=1920&q=80"
          alt="Adventure Travel"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-slate-900/40"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-6">
              Explore the<br />
              <span className="text-amber-500">World</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 leading-relaxed">
              Embark on luxury adventures to the world's most breathtaking destinations. Your journey of a lifetime starts here.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/tours" className="bg-amber-500 text-slate-900 px-10 py-4 font-bold hover:bg-amber-600 transition text-center">
                EXPLORE TOURS
              </Link>
              <Link href="/destinations" className="border-2 border-white text-white px-10 py-4 font-bold hover:bg-white hover:text-slate-900 transition text-center">
                VIEW DESTINATIONS
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-slate-900">Featured Destinations</h2>
            <p className="text-xl text-gray-600">Discover extraordinary places around the globe</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", title: "Swiss Alps", desc: "Mountain adventures in pristine landscapes" },
              { img: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&q=80", title: "Maldives", desc: "Tropical paradise and crystal waters" },
              { img: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=80", title: "Iceland", desc: "Land of fire and ice adventures" }
            ].map((dest, i) => (
              <div key={i} className="group relative aspect-[4/5] overflow-hidden rounded-lg shadow-xl">
                <Image
                  src={dest.img}
                  alt={dest.title}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="text-white text-3xl font-bold mb-2">{dest.title}</h3>
                    <p className="text-gray-300">{dest.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-slate-900">Why Choose Wanderlust</h2>
            <p className="text-xl text-gray-600">Experience the difference of luxury adventure travel</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: "🌍", title: "Global Reach", desc: "Access to 100+ destinations worldwide" },
              { icon: "⭐", title: "Luxury Service", desc: "5-star accommodations and experiences" },
              { icon: "👥", title: "Expert Guides", desc: "Professional local guides everywhere" },
              { icon: "🛡️", title: "Safe Travel", desc: "Comprehensive safety and insurance" }
            ].map((feature, i) => (
              <div key={i} className="text-center p-6">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-slate-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Tours */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-amber-500">Popular Tours</h2>
            <p className="text-xl text-gray-300">Our most sought-after adventure packages</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80", title: "African Safari", days: "10 Days", price: "$5,999" },
              { img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80", title: "Alpine Expedition", days: "7 Days", price: "$4,499" },
              { img: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80", title: "Amazon Adventure", days: "12 Days", price: "$6,799" },
              { img: "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?w=800&q=80", title: "Arctic Explorer", days: "14 Days", price: "$8,999" }
            ].map((tour, i) => (
              <div key={i} className="bg-slate-800 rounded-lg overflow-hidden hover:shadow-2xl transition">
                <div className="relative h-64">
                  <Image
                    src={tour.img}
                    alt={tour.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-amber-500">{tour.title}</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400">⏱️ {tour.days}</span>
                    <span className="text-2xl font-bold text-white">{tour.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-slate-900">What Travelers Say</h2>
            <p className="text-xl text-gray-600">Real experiences from our adventurers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Johnson", location: "New York", text: "The Swiss Alps tour was absolutely incredible! Every detail was perfect." },
              { name: "Michael Chen", location: "San Francisco", text: "Best travel experience of my life. The guides were knowledgeable and friendly." },
              { name: "Emma Williams", location: "London", text: "Wanderlust made our dream vacation a reality. Highly recommended!" }
            ].map((review, i) => (
              <div key={i} className="bg-white p-8 rounded-lg shadow-lg">
                <div className="text-amber-500 text-3xl mb-4">⭐⭐⭐⭐⭐</div>
                <p className="text-gray-700 mb-6 italic">"{review.text}"</p>
                <div>
                  <p className="font-bold text-slate-900">{review.name}</p>
                  <p className="text-gray-600">{review.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-amber-500 to-amber-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold text-slate-900 mb-6">Ready for Your Next Adventure?</h2>
          <p className="text-xl text-slate-800 mb-12">
            Let us help you plan the journey of a lifetime
          </p>
          <Link href="/contact" className="inline-block bg-slate-900 text-white px-12 py-4 font-bold hover:bg-slate-800 transition">
            START PLANNING
          </Link>
        </div>
      </section>
    </div>
  );
}
