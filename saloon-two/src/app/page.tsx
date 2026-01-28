import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[700px] flex items-center justify-center text-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1562322140-8baeececf3df?w=1920&q=80"
          alt="Modern salon interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FF69B4]/80 to-[#FFB6C1]/80"></div>
        <div className="relative z-10 max-w-4xl px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 font-[family-name:var(--font-poppins)]">
            Bloom Beauty Studio
          </h1>
          <p className="text-xl md:text-2xl text-white mb-4">
            Fresh, Modern, Beautiful
          </p>
          <p className="text-lg text-white mb-8 max-w-2xl mx-auto">
            Step into a world of contemporary beauty where innovation meets style. Our modern approach ensures you always look your best.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-white text-[#FF69B4] px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition shadow-lg">
              Book Now
            </Link>
            <Link href="/services" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-[#FF69B4] transition">
              Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#2C2C2C]">Why Choose Bloom Beauty</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="text-5xl mb-4">💖</div>
              <h3 className="text-2xl font-bold mb-3 text-[#FF69B4]">Modern Techniques</h3>
              <p className="text-gray-600">Latest trends and cutting-edge styling methods</p>
            </div>
            <div className="p-6">
              <div className="text-5xl mb-4">✨</div>
              <h3 className="text-2xl font-bold mb-3 text-[#FF69B4]">Creative Team</h3>
              <p className="text-gray-600">Passionate stylists who love what they do</p>
            </div>
            <div className="p-6">
              <div className="text-5xl mb-4">🌸</div>
              <h3 className="text-2xl font-bold mb-3 text-[#FF69B4]">Fresh Vibes</h3>
              <p className="text-gray-600">Bright, welcoming atmosphere you'll love</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-[#FFF0F5]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=800&q=80"
                alt="Salon interior"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold mb-6 text-[#FF69B4]">15 Years of Excellence</h2>
              <p className="text-lg text-gray-700 mb-4">
                Since 2009, Bloom Beauty has been the premier destination for modern beauty services. Our commitment to excellence and client satisfaction has made us the most trusted name in contemporary beauty.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                We combine traditional techniques with modern innovations to deliver results that exceed expectations. Every member of our team is passionate about making you look and feel your absolute best.
              </p>
              <Link href="/about" className="inline-block bg-[#FF69B4] text-white px-8 py-3 rounded-full font-bold hover:bg-[#FF1493] transition">
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-[#2C2C2C]">What We Offer</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            From trendy cuts to relaxing spa treatments, we provide everything you need to look and feel amazing.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Hair Styling", desc: "Expert cuts, colors, and treatments for all hair types", icon: "✂️", services: ["Women's Cut", "Men's Cut", "Color", "Highlights"] },
              { title: "Spa Services", desc: "Relaxing facials and body treatments to rejuvenate", icon: "💆", services: ["Facials", "Massage", "Body Scrub", "Aromatherapy"] },
              { title: "Nail Care", desc: "Manicures, pedicures, and stunning nail art", icon: "💅", services: ["Manicure", "Pedicure", "Gel Polish", "Nail Art"] }
            ].map((service, i) => (
              <div key={i} className="bg-[#FFF0F5] p-8 rounded-2xl shadow-lg border-2 border-[#FFB6C1] hover:shadow-xl transition">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-[#FF69B4]">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.desc}</p>
                <ul className="space-y-2 mb-6">
                  {service.services.map((item, j) => (
                    <li key={j} className="text-gray-700">• {item}</li>
                  ))}
                </ul>
                <Link href="/services" className="text-[#FF69B4] font-bold hover:text-[#FF1493]">View All Services →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-20 bg-[#FFF0F5]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#FF69B4]">Special Offers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold text-[#FF69B4]">New Client Special</h3>
                <span className="bg-[#FF69B4] text-white px-4 py-2 rounded-full font-bold">20% OFF</span>
              </div>
              <p className="text-gray-700 mb-4">First-time clients receive 20% off any service. Experience modern beauty at an exceptional value.</p>
              <Link href="/contact" className="text-[#FF69B4] font-bold hover:text-[#FF1493]">Book Now →</Link>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold text-[#FF69B4]">Referral Reward</h3>
                <span className="bg-[#FF69B4] text-white px-4 py-2 rounded-full font-bold">$25 OFF</span>
              </div>
              <p className="text-gray-700 mb-4">Refer a friend and you both receive $25 off your next service. Share the beauty!</p>
              <Link href="/contact" className="text-[#FF69B4] font-bold hover:text-[#FF1493]">Learn More →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-[#FF69B4]">Our Work</h2>
          <p className="text-center text-gray-600 mb-12">See the transformations we create every day</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&q=80",
              "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=400&q=80",
              "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80",
              "https://images.unsplash.com/photo-1595475884562-073c30d45670?w=400&q=80"
            ].map((src, i) => (
              <div key={i} className="aspect-square relative rounded-2xl overflow-hidden shadow-lg group">
                <Image
                  src={src}
                  alt={`Gallery ${i + 1}`}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-300"
                />
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/gallery" className="inline-block bg-[#FF69B4] text-white px-8 py-3 rounded-full font-bold hover:bg-[#FF1493] transition">
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-20 bg-[#FFF0F5]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-[#FF69B4]">Client Love</h2>
          <p className="text-center text-gray-600 mb-12">Join thousands of satisfied clients</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Jennifer Smith", text: "Absolutely amazing experience! The staff is professional and the results exceeded my expectations.", rating: 5 },
              { name: "Lisa Anderson", text: "I've been coming here for years and they never disappoint. Worth every penny!", rating: 5 },
              { name: "Amanda Taylor", text: "The spa services are incredible! I left feeling completely rejuvenated.", rating: 5 }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-lg border-2 border-[#FFB6C1]">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <span key={j} className="text-[#FF69B4] text-2xl">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <p className="font-bold text-[#FF69B4]">- {testimonial.name}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/testimonials" className="text-[#FF69B4] font-bold hover:text-[#FF1493] text-lg">Read More Reviews →</Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-[#FF69B4] to-[#FFB6C1]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "15+", label: "Years Experience" },
              { number: "10K+", label: "Happy Clients" },
              { number: "50+", label: "Services Offered" },
              { number: "4.9", label: "Average Rating" }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-5xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-white">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-[#FF69B4]">Meet Our Expert Team</h2>
          <p className="text-center text-gray-600 mb-12">Talented professionals dedicated to your beauty</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Johnson", role: "Master Stylist", exp: "15 years" },
              { name: "Michael Chen", role: "Color Specialist", exp: "12 years" },
              { name: "Emma Davis", role: "Spa Director", exp: "10 years" }
            ].map((member, i) => (
              <div key={i} className="text-center">
                <div className="w-48 h-48 bg-gradient-to-br from-[#FF69B4] to-[#FFB6C1] rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-bold text-[#FF69B4] mb-2">{member.name}</h3>
                <p className="text-gray-600 mb-1">{member.role}</p>
                <p className="text-gray-500">{member.exp} experience</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/about" className="text-[#FF69B4] font-bold hover:text-[#FF1493] text-lg">Meet the Full Team →</Link>
          </div>
        </div>
      </section>

      {/* Blog/Tips Section */}
      <section className="py-20 bg-[#FFF0F5]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#FF69B4]">Beauty Tips & Trends</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Winter Hair Care", desc: "Essential tips to keep your hair healthy during cold months", date: "Jan 15, 2026" },
              { title: "2026 Color Trends", desc: "Discover the hottest hair colors for the new year", date: "Jan 10, 2026" },
              { title: "Skincare Routine", desc: "Build the perfect daily skincare routine for glowing skin", date: "Jan 5, 2026" }
            ].map((post, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition border-2 border-[#FFB6C1]">
                <div className="h-48 bg-gradient-to-br from-[#FF69B4] to-[#FFB6C1] rounded-2xl mb-4"></div>
                <p className="text-sm text-gray-500 mb-2">{post.date}</p>
                <h3 className="text-xl font-bold mb-3 text-[#FF69B4]">{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.desc}</p>
                <a href="#" className="text-[#FF69B4] font-bold hover:text-[#FF1493]">Read More →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#FF69B4] to-[#FFB6C1] text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-white mb-6">Ready for a Fresh New Look?</h2>
          <p className="text-xl text-white mb-8">Book your appointment and let us bring out your beauty</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-white text-[#FF69B4] px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition inline-block shadow-lg">
              Book Appointment
            </Link>
            <a href="tel:5551234567" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-[#FF69B4] transition inline-block">
              Call (555) 123-4567
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
