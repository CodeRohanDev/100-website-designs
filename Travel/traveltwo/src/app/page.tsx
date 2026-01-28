import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-orange-50">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-gradient-to-r from-purple-600 to-orange-500 text-white px-6 py-2 rounded-full mb-6 font-bold">
                🌍 Travel on a Budget
              </div>
              <h1 className="text-6xl md:text-7xl font-extrabold text-gray-900 mb-6">
                Adventure<br />
                <span className="bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">Awaits!</span>
              </h1>
              <p className="text-xl text-gray-700 mb-10 leading-relaxed">
                Join thousands of young travelers exploring the world without breaking the bank. Epic adventures start here! 🎒✨
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/tours" className="bg-gradient-to-r from-purple-600 to-orange-500 text-white px-8 py-4 rounded-full hover:shadow-lg transition text-center font-bold">
                  Browse Tours
                </Link>
                <Link href="/destinations" className="border-2 border-purple-600 text-purple-600 px-8 py-4 rounded-full hover:bg-purple-50 transition text-center font-bold">
                  Explore Destinations
                </Link>
              </div>
            </div>
            <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80"
                alt="Backpacker"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold mb-4 text-gray-900">🔥 Trending Destinations</h2>
            <p className="text-xl text-gray-600">Where everyone's heading this year</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&q=80", title: "Thailand", price: "From $599", emoji: "🏝️" },
              { img: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80", title: "Peru", price: "From $799", emoji: "⛰️" },
              { img: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=80", title: "Iceland", price: "From $899", emoji: "🌋" }
            ].map((dest, i) => (
              <div key={i} className="group relative aspect-square overflow-hidden rounded-3xl shadow-xl">
                <Image
                  src={dest.img}
                  alt={dest.title}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900 via-purple-900/50 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <div className="text-5xl mb-2">{dest.emoji}</div>
                    <h3 className="text-white text-3xl font-bold mb-2">{dest.title}</h3>
                    <p className="text-orange-400 font-bold text-xl">{dest.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white rounded-3xl mx-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold mb-4 text-gray-900">Why Nomad Trails? 🤔</h2>
            <p className="text-xl text-gray-600">We get it - you want adventure, not debt!</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { emoji: "💰", title: "Budget-Friendly", desc: "Affordable prices for students & young travelers" },
              { emoji: "👥", title: "Meet People", desc: "Join group tours and make lifelong friends" },
              { emoji: "🎉", title: "Epic Experiences", desc: "Unforgettable adventures and activities" },
              { emoji: "📱", title: "Easy Booking", desc: "Book online in minutes, no hassle" }
            ].map((feature, i) => (
              <div key={i} className="text-center p-6 bg-gradient-to-br from-purple-50 to-orange-50 rounded-2xl">
                <div className="text-6xl mb-4">{feature.emoji}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tours */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold mb-4 text-gray-900">🎒 Featured Tours</h2>
            <p className="text-xl text-gray-600">Our most popular backpacker adventures</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800&q=80", title: "Southeast Asia Loop", days: "21 Days", price: "$1,299", rating: "4.9" },
              { img: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80", title: "Inca Trail Adventure", days: "14 Days", price: "$999", rating: "4.8" },
              { img: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=800&q=80", title: "Iceland Ring Road", days: "10 Days", price: "$1,499", rating: "5.0" },
              { img: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&q=80", title: "New Zealand Explorer", days: "18 Days", price: "$1,799", rating: "4.9" }
            ].map((tour, i) => (
              <div key={i} className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition">
                <div className="relative h-64">
                  <Image
                    src={tour.img}
                    alt={tour.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white px-4 py-2 rounded-full font-bold text-gray-900">
                    ⭐ {tour.rating}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-gray-900">{tour.title}</h3>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-600">📅 {tour.days}</span>
                    <span className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-orange-500 bg-clip-text text-transparent">{tour.price}</span>
                  </div>
                  <Link href="/contact" className="block w-full bg-gradient-to-r from-purple-600 to-orange-500 text-white px-6 py-3 rounded-full hover:shadow-lg transition text-center font-bold">
                    Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gradient-to-r from-purple-600 to-orange-500 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold mb-4">💬 What Travelers Say</h2>
            <p className="text-xl text-purple-100">Real reviews from real adventurers</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Jake, 24", text: "Best decision ever! Made so many friends and saw amazing places on a budget!" },
              { name: "Sophie, 22", text: "Nomad Trails made my gap year dreams come true. Can't wait for the next trip!" },
              { name: "Alex, 26", text: "Affordable, fun, and well-organized. Perfect for solo travelers like me!" }
            ].map((review, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm p-8 rounded-3xl">
                <p className="text-lg mb-6 italic">"{review.text}"</p>
                <p className="font-bold">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-extrabold mb-6 text-gray-900">Ready to Start Your Adventure? 🚀</h2>
          <p className="text-xl text-gray-600 mb-12">
            Join the Nomad Trails community today!
          </p>
          <Link href="/contact" className="inline-block bg-gradient-to-r from-purple-600 to-orange-500 text-white px-12 py-4 rounded-full hover:shadow-lg transition font-bold text-lg">
            Let's Go! 🎒
          </Link>
        </div>
      </section>
    </div>
  );
}
