import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[700px] flex items-center justify-center text-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=1920&q=80"
          alt="Natural salon interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2D5016]/85 to-[#3a6020]/85"></div>
        <div className="relative z-10 max-w-4xl px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-[#FAF3E0] mb-6 font-[family-name:var(--font-merriweather)]">
            Nature's Touch Salon
          </h1>
          <p className="text-xl md:text-2xl text-[#FAF3E0] mb-4">
            Organic Beauty, Naturally Beautiful
          </p>
          <p className="text-lg text-[#FAF3E0] mb-8 max-w-2xl mx-auto">
            Embrace natural beauty with our organic treatments and eco-friendly products. We care for you and the planet.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-[#87A96B] text-[#2D5016] px-8 py-4 rounded-full text-lg font-bold hover:bg-[#FAF3E0] transition">
              Book Appointment
            </Link>
            <Link href="/services" className="bg-transparent border-2 border-[#FAF3E0] text-[#FAF3E0] px-8 py-4 rounded-full text-lg font-bold hover:bg-[#FAF3E0] hover:text-[#2D5016] transition">
              Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#2D5016]">Why Choose Nature's Touch</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="text-5xl mb-4">🌿</div>
              <h3 className="text-2xl font-bold mb-3 text-[#2D5016]">Organic Products</h3>
              <p className="text-[#8B7355]">100% natural and eco-friendly beauty solutions</p>
            </div>
            <div className="p-6">
              <div className="text-5xl mb-4">🍃</div>
              <h3 className="text-2xl font-bold mb-3 text-[#2D5016]">Sustainable Practices</h3>
              <p className="text-[#8B7355]">Environmentally conscious beauty treatments</p>
            </div>
            <div className="p-6">
              <div className="text-5xl mb-4">🌱</div>
              <h3 className="text-2xl font-bold mb-3 text-[#2D5016]">Holistic Approach</h3>
              <p className="text-[#8B7355]">Wellness-focused beauty from inside out</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-[#FAF3E0]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[500px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=800&q=80"
                alt="Salon interior"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold mb-6 text-[#2D5016]">15 Years of Natural Excellence</h2>
              <p className="text-lg text-[#8B7355] mb-4">
                Since 2009, Nature's Touch has been the premier destination for organic beauty services. Our commitment to natural excellence and environmental responsibility has made us the most trusted name in eco-conscious beauty.
              </p>
              <p className="text-lg text-[#8B7355] mb-6">
                We combine traditional holistic techniques with modern organic innovations to deliver results that exceed expectations while respecting the earth. Every member of our team is passionate about natural beauty and sustainability.
              </p>
              <Link href="/about" className="inline-block bg-[#87A96B] text-[#2D5016] px-8 py-3 rounded-full font-bold hover:bg-[#2D5016] hover:text-[#FAF3E0] transition">
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-[#2D5016]">Our Services</h2>
          <p className="text-center text-[#8B7355] mb-12 max-w-2xl mx-auto">
            Natural beauty treatments using organic products that nourish your hair, skin, and soul.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Hair Styling", desc: "Expert cuts, colors, and treatments with organic products", icon: "✂️", services: ["Organic Color", "Natural Cuts", "Herbal Treatments", "Plant-Based Care"] },
              { title: "Spa Services", desc: "Relaxing facials and body treatments using natural ingredients", icon: "💆", services: ["Organic Facials", "Herbal Massage", "Natural Scrubs", "Aromatherapy"] },
              { title: "Nail Care", desc: "Eco-friendly manicures, pedicures, and nail art", icon: "💅", services: ["Natural Manicure", "Organic Pedicure", "Plant-Based Polish", "Eco Nail Art"] }
            ].map((service, i) => (
              <div key={i} className="bg-[#FAF3E0] p-8 rounded-lg shadow-lg border-l-4 border-[#87A96B] hover:shadow-xl transition">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-[#2D5016]">{service.title}</h3>
                <p className="text-[#8B7355] mb-4">{service.desc}</p>
                <ul className="space-y-2 mb-6">
                  {service.services.map((item, j) => (
                    <li key={j} className="text-[#8B7355]">• {item}</li>
                  ))}
                </ul>
                <Link href="/services" className="text-[#87A96B] font-bold hover:text-[#2D5016]">View All Services →</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-20 bg-[#FAF3E0]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#2D5016]">Special Offers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-[#87A96B]">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold text-[#2D5016]">New Client Special</h3>
                <span className="bg-[#87A96B] text-[#2D5016] px-4 py-2 rounded-full font-bold">20% OFF</span>
              </div>
              <p className="text-[#8B7355] mb-4">First-time clients receive 20% off any organic service. Experience natural beauty at an exceptional value.</p>
              <Link href="/contact" className="text-[#87A96B] font-bold hover:text-[#2D5016]">Book Now →</Link>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-[#87A96B]">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold text-[#2D5016]">Eco Referral Reward</h3>
                <span className="bg-[#87A96B] text-[#2D5016] px-4 py-2 rounded-full font-bold">$25 OFF</span>
              </div>
              <p className="text-[#8B7355] mb-4">Refer a friend and you both receive $25 off your next service. Share the natural beauty!</p>
              <Link href="/contact" className="text-[#87A96B] font-bold hover:text-[#2D5016]">Learn More →</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-[#2D5016]">Our Work</h2>
          <p className="text-center text-[#8B7355] mb-12">See the natural transformations we create every day</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&q=80",
              "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=400&q=80",
              "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80",
              "https://images.unsplash.com/photo-1595475884562-073c30d45670?w=400&q=80"
            ].map((src, i) => (
              <div key={i} className="aspect-square relative rounded-lg overflow-hidden shadow-lg group">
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
            <Link href="/gallery" className="inline-block bg-[#87A96B] text-[#2D5016] px-8 py-3 rounded-full font-bold hover:bg-[#2D5016] hover:text-[#FAF3E0] transition">
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-20 bg-[#FAF3E0]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-[#2D5016]">Client Testimonials</h2>
          <p className="text-center text-[#8B7355] mb-12">Join thousands of satisfied eco-conscious clients</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Lisa Anderson", text: "I love the organic approach! My hair has never been healthier. The natural products make such a difference.", rating: 5 },
              { name: "Amanda Taylor", text: "The spa services are incredible! I left feeling completely rejuvenated and guilt-free about the environment.", rating: 5 },
              { name: "Jennifer Smith", text: "Finally found a salon that aligns with my values. Excellent service and truly organic products!", rating: 5 }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-[#87A96B]">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <span key={j} className="text-[#87A96B] text-2xl">★</span>
                  ))}
                </div>
                <p className="text-[#8B7355] mb-4 italic">"{testimonial.text}"</p>
                <p className="font-bold text-[#2D5016]">- {testimonial.name}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/testimonials" className="text-[#87A96B] font-bold hover:text-[#2D5016] text-lg">Read More Reviews →</Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-[#2D5016]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "15+", label: "Years Experience" },
              { number: "10K+", label: "Happy Clients" },
              { number: "100%", label: "Organic Products" },
              { number: "4.9", label: "Average Rating" }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-5xl font-bold text-[#87A96B] mb-2">{stat.number}</div>
                <div className="text-[#FAF3E0]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-[#2D5016]">Meet Our Expert Team</h2>
          <p className="text-center text-[#8B7355] mb-12">Passionate professionals dedicated to natural beauty</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Johnson", role: "Master Stylist", exp: "15 years" },
              { name: "Michael Chen", role: "Organic Color Specialist", exp: "12 years" },
              { name: "Emma Davis", role: "Holistic Spa Director", exp: "10 years" }
            ].map((member, i) => (
              <div key={i} className="text-center">
                <div className="w-48 h-48 bg-[#87A96B] rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-bold text-[#2D5016] mb-2">{member.name}</h3>
                <p className="text-[#8B7355] mb-1">{member.role}</p>
                <p className="text-gray-500">{member.exp} experience</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/about" className="text-[#87A96B] font-bold hover:text-[#2D5016] text-lg">Meet the Full Team →</Link>
          </div>
        </div>
      </section>

      {/* Blog/Tips Section */}
      <section className="py-20 bg-[#FAF3E0]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#2D5016]">Natural Beauty Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Organic Hair Care", desc: "Essential tips for maintaining healthy hair naturally", date: "Jan 15, 2026" },
              { title: "Eco-Friendly Beauty", desc: "Sustainable beauty practices for everyday life", date: "Jan 10, 2026" },
              { title: "Natural Skincare", desc: "Build a plant-based skincare routine that works", date: "Jan 5, 2026" }
            ].map((post, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition border-l-4 border-[#87A96B]">
                <div className="h-48 bg-gradient-to-br from-[#2D5016] to-[#87A96B] rounded-lg mb-4"></div>
                <p className="text-sm text-gray-500 mb-2">{post.date}</p>
                <h3 className="text-xl font-bold mb-3 text-[#2D5016]">{post.title}</h3>
                <p className="text-[#8B7355] mb-4">{post.desc}</p>
                <a href="#" className="text-[#87A96B] font-bold hover:text-[#2D5016]">Read More →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#2D5016] text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-[#FAF3E0] mb-6">Experience Natural Beauty</h2>
          <p className="text-xl text-[#87A96B] mb-8">Book your organic treatment today and feel the difference</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-[#87A96B] text-[#2D5016] px-8 py-4 rounded-full text-lg font-bold hover:bg-[#FAF3E0] transition inline-block">
              Book Appointment
            </Link>
            <a href="tel:5551234567" className="bg-transparent border-2 border-[#87A96B] text-[#87A96B] px-8 py-4 rounded-full text-lg font-bold hover:bg-[#87A96B] hover:text-[#2D5016] transition inline-block">
              Call (555) 123-4567
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
