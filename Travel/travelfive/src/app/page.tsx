import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-100">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center">
        <Image
          src="https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=1920&q=80"
          alt="Historical Architecture"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/90 to-stone-900/50"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <div className="border-4 border-amber-600 inline-block px-8 py-3 mb-6 bg-stone-900/50">
              <span className="text-amber-500 font-bold text-lg">EST. 2010</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-serif font-bold text-amber-100 mb-6">
              Journey Through<br />
              <span className="text-amber-500">History</span>
            </h1>
            <p className="text-xl md:text-2xl text-stone-300 mb-10 leading-relaxed">
              Explore ancient civilizations, UNESCO World Heritage sites, and cultural treasures with expert historians as your guides.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/tours" className="bg-amber-600 text-stone-900 px-10 py-4 font-bold hover:bg-amber-700 transition text-center border-2 border-amber-600">
                EXPLORE TOURS
              </Link>
              <Link href="/destinations" className="border-2 border-amber-500 text-amber-500 px-10 py-4 font-bold hover:bg-amber-500 hover:text-stone-900 transition text-center">
                VIEW DESTINATIONS
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-24 bg-stone-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif font-bold mb-4 text-amber-500">UNESCO World Heritage Sites</h2>
            <p className="text-xl text-stone-400">Discover humanity's greatest achievements</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&q=80", title: "Ancient Rome", era: "753 BC - 476 AD" },
              { img: "https://images.unsplash.com/photo-1549144511-f099e773c147?w=800&q=80", title: "Egyptian Pyramids", era: "2580 BC - 2560 BC" },
              { img: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80", title: "Machu Picchu", era: "1450 AD" }
            ].map((dest, i) => (
              <div key={i} className="group relative aspect-[3/4] overflow-hidden border-4 border-amber-600">
                <Image
                  src={dest.img}
                  alt={dest.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/50 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-8 border-t-4 border-amber-600">
                    <h3 className="text-amber-100 text-3xl font-serif font-bold mb-2">{dest.title}</h3>
                    <p className="text-amber-500 font-semibold">{dest.era}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif font-bold mb-4 text-stone-900">The Heritage Routes Difference</h2>
            <p className="text-xl text-stone-600">Expert-led cultural immersion</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: "🎓", title: "Expert Historians", desc: "PhD-level guides with deep knowledge" },
              { icon: "🏛️", title: "Exclusive Access", desc: "Private tours of restricted sites" },
              { icon: "📚", title: "Small Groups", desc: "Maximum 12 travelers per tour" },
              { icon: "🎨", title: "Cultural Immersion", desc: "Authentic local experiences" }
            ].map((feature, i) => (
              <div key={i} className="text-center p-6 bg-stone-900 border-4 border-amber-600">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-serif font-bold mb-3 text-amber-500">{feature.title}</h3>
                <p className="text-stone-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tours */}
      <section className="py-24 bg-stone-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif font-bold mb-4 text-amber-500">Signature Tours</h2>
            <p className="text-xl text-stone-400">Curated historical journeys</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&q=80", title: "Classical Rome & Greece", days: "14 Days", era: "Ancient Civilizations" },
              { img: "https://images.unsplash.com/photo-1549144511-f099e773c147?w=800&q=80", title: "Mysteries of Egypt", days: "12 Days", era: "Pharaonic Era" },
              { img: "https://images.unsplash.com/photo-1528127269322-539801943592?w=800&q=80", title: "Inca Empire Trail", days: "10 Days", era: "Pre-Columbian" },
              { img: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80", title: "Medieval Europe", days: "16 Days", era: "Middle Ages" }
            ].map((tour, i) => (
              <div key={i} className="bg-stone-800 border-4 border-amber-600 overflow-hidden hover:shadow-2xl transition">
                <div className="relative h-64">
                  <Image
                    src={tour.img}
                    alt={tour.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-serif font-bold mb-3 text-amber-500">{tour.title}</h3>
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-stone-400">📅 {tour.days}</span>
                    <span className="text-amber-600 font-bold">🏛️ {tour.era}</span>
                  </div>
                  <Link href="/contact" className="block w-full bg-amber-600 text-stone-900 px-8 py-3 font-bold hover:bg-amber-700 transition text-center border-2 border-amber-600">
                    INQUIRE NOW
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-24 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif font-bold mb-4 text-stone-900">Every Tour Includes</h2>
            <p className="text-xl text-stone-600">Premium cultural experiences</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: "🎓", title: "Expert Guides" },
              { icon: "🏨", title: "Historic Hotels" },
              { icon: "🍽️", title: "Traditional Cuisine" },
              { icon: "🎫", title: "Skip-the-Line Access" },
              { icon: "📖", title: "Study Materials" },
              { icon: "🎧", title: "Audio Equipment" },
              { icon: "📸", title: "Photo Opportunities" },
              { icon: "🎁", title: "Cultural Gifts" }
            ].map((item, i) => (
              <div key={i} className="text-center p-6 bg-stone-900 border-2 border-amber-600">
                <div className="text-5xl mb-3">{item.icon}</div>
                <h3 className="text-lg font-serif font-bold text-amber-500">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-stone-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif font-bold mb-4 text-amber-500">Traveler Testimonials</h2>
            <p className="text-xl text-stone-400">What our guests say</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Dr. Patricia Williams", text: "The depth of historical knowledge from our guides was extraordinary. A truly enriching experience." },
              { name: "James & Carol Bennett", text: "Heritage Routes brought ancient civilizations to life. The exclusive access was remarkable." },
              { name: "Professor Michael Chen", text: "As a history professor, I was impressed by the scholarly approach and attention to detail." }
            ].map((review, i) => (
              <div key={i} className="bg-stone-800 p-8 border-4 border-amber-600">
                <p className="text-lg text-stone-300 mb-6 italic font-serif">"{review.text}"</p>
                <p className="font-bold text-amber-500">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-amber-700 to-amber-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-serif font-bold text-stone-900 mb-6">Begin Your Historical Journey</h2>
          <p className="text-xl text-stone-800 mb-12">
            Discover the stories that shaped our world
          </p>
          <Link href="/contact" className="inline-block bg-stone-900 text-amber-500 px-12 py-4 font-bold hover:bg-stone-800 transition border-4 border-stone-900">
            CONTACT US
          </Link>
        </div>
      </section>
    </div>
  );
}
