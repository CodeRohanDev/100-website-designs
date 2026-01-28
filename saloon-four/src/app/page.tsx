import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[700px] flex items-center justify-center text-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=1920&q=80"
          alt="Vibrant salon interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#6A0DAD]/85 via-[#8A2BE2]/85 to-[#001F3F]/85"></div>
        <div className="relative z-10 max-w-4xl px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Vivid Salon
          </h1>
          <p className="text-xl md:text-2xl text-[#E6E6FA] mb-4">
            Bold. Vibrant. Unforgettable.
          </p>
          <p className="text-lg text-white mb-8 max-w-2xl mx-auto">
            Dare to be different. Our bold approach to beauty ensures you stand out from the crowd with confidence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-[#8A2BE2] text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-[#6A0DAD] transition shadow-lg">
              Book Now
            </Link>
            <Link href="/services" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-[#6A0DAD] transition">
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="text-5xl mb-4">⚡</div>
              <h3 className="text-2xl font-bold mb-3 text-[#6A0DAD]">Bold Transformations</h3>
              <p className="text-gray-600">Dramatic changes that make a statement</p>
            </div>
            <div className="p-6">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-2xl font-bold mb-3 text-[#6A0DAD]">Creative Vision</h3>
              <p className="text-gray-600">Artistic stylists with unique perspectives</p>
            </div>
            <div className="p-6">
              <div className="text-5xl mb-4">💜</div>
              <h3 className="text-2xl font-bold mb-3 text-[#6A0DAD]">Vibrant Energy</h3>
              <p className="text-gray-600">Dynamic atmosphere that inspires confidence</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-[#E6E6FA]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80"
                alt="About Vivid Salon"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold mb-6 text-[#6A0DAD]">About Vivid Salon</h2>
              <p className="text-gray-700 mb-4">
                For over 15 years, we've been transforming lives through bold, vibrant beauty services. Our team of expert stylists brings creativity and passion to every appointment.
              </p>
              <p className="text-gray-700 mb-6">
                We believe beauty should be fearless and fun. That's why we specialize in dramatic transformations that help you express your unique personality.
              </p>
              <Link href="/about" className="bg-[#8A2BE2] text-white px-6 py-3 rounded-full font-bold hover:bg-[#6A0DAD] transition inline-block">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-[#001F3F]">Our Services</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Bold beauty services designed to make you feel confident and unforgettable.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {[
              { title: "Hair Styling", desc: "Expert cuts, colors, and treatments for dramatic results", icon: "✂️" },
              { title: "Spa Services", desc: "Relaxing facials and body treatments to rejuvenate", icon: "💆" },
              { title: "Nail Care", desc: "Bold manicures, pedicures, and artistic nail designs", icon: "💅" }
            ].map((service, i) => (
              <div key={i} className="bg-[#E6E6FA] p-8 rounded-xl shadow-lg border-t-4 border-[#8A2BE2] hover:shadow-2xl transition transform hover:-translate-y-1">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-[#6A0DAD]">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link href="/services" className="bg-[#8A2BE2] text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-[#6A0DAD] transition inline-block">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-20 bg-[#001F3F]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#E6E6FA]">Special Offers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#6A0DAD] p-8 rounded-xl text-white">
              <h3 className="text-2xl font-bold mb-4">New Client Special</h3>
              <p className="text-xl mb-4">20% OFF your first visit</p>
              <p className="mb-6">Experience our bold approach to beauty at a special introductory rate.</p>
              <Link href="/contact" className="bg-white text-[#6A0DAD] px-6 py-3 rounded-full font-bold hover:bg-[#E6E6FA] transition inline-block">
                Claim Offer
              </Link>
            </div>
            <div className="bg-[#8A2BE2] p-8 rounded-xl text-white">
              <h3 className="text-2xl font-bold mb-4">Refer a Friend</h3>
              <p className="text-xl mb-4">Get $25 credit for each referral</p>
              <p className="mb-6">Share the Vivid experience and earn rewards for every friend you bring.</p>
              <Link href="/contact" className="bg-white text-[#8A2BE2] px-6 py-3 rounded-full font-bold hover:bg-[#E6E6FA] transition inline-block">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#6A0DAD]">Our Work</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&q=80",
              "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=400&q=80",
              "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80",
              "https://images.unsplash.com/photo-1595475884562-073c30d45670?w=400&q=80"
            ].map((src, i) => (
              <div key={i} className="aspect-square relative rounded-lg overflow-hidden">
                <Image src={src} alt={`Gallery ${i + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link href="/gallery" className="text-[#8A2BE2] font-bold text-lg hover:text-[#6A0DAD]">
              View Full Gallery →
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-20 bg-[#E6E6FA]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#6A0DAD]">What Clients Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Robert Williams", text: "Best salon in town! The attention to detail and customer service is unmatched.", rating: 5 },
              { name: "David Martinez", text: "Professional, friendly, and skilled. My transformation was incredible!", rating: 5 },
              { name: "Sarah Johnson", text: "They made me feel amazing! The bold color I got is exactly what I wanted.", rating: 5 }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-[#8A2BE2]">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <span key={j} className="text-[#8A2BE2] text-xl">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <p className="font-bold text-[#6A0DAD]">- {testimonial.name}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/testimonials" className="text-[#8A2BE2] font-bold hover:text-[#6A0DAD]">Read More Reviews →</Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-[#8A2BE2] mb-2">5000+</div>
              <p className="text-gray-600">Happy Clients</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-[#8A2BE2] mb-2">15+</div>
              <p className="text-gray-600">Years Experience</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-[#8A2BE2] mb-2">20+</div>
              <p className="text-gray-600">Expert Stylists</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-[#8A2BE2] mb-2">4.9</div>
              <p className="text-gray-600">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="py-20 bg-[#001F3F]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#E6E6FA]">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Johnson", role: "Master Stylist", exp: "15 years" },
              { name: "Michael Chen", role: "Color Specialist", exp: "12 years" },
              { name: "Emma Davis", role: "Spa Director", exp: "10 years" }
            ].map((member, i) => (
              <div key={i} className="text-center">
                <div className="w-40 h-40 bg-[#8A2BE2] rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-bold text-[#E6E6FA] mb-2">{member.name}</h3>
                <p className="text-white mb-1">{member.role}</p>
                <p className="text-gray-400">{member.exp} experience</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/about" className="text-[#E6E6FA] font-bold hover:text-white">Meet the Full Team →</Link>
          </div>
        </div>
      </section>

      {/* Blog/Tips Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#6A0DAD]">Beauty Tips & Trends</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Bold Color Trends 2026", desc: "Discover the hottest hair colors making waves this year" },
              { title: "Hair Care Essentials", desc: "Keep your vibrant color looking fresh with these tips" },
              { title: "Style Transformation Guide", desc: "Everything you need to know before your makeover" }
            ].map((post, i) => (
              <div key={i} className="bg-[#E6E6FA] p-6 rounded-xl">
                <h3 className="text-xl font-bold mb-3 text-[#6A0DAD]">{post.title}</h3>
                <p className="text-gray-600 mb-4">{post.desc}</p>
                <a href="#" className="text-[#8A2BE2] font-bold hover:text-[#6A0DAD]">Read More →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#001F3F] to-[#6A0DAD] text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-white mb-6">Transform Your Style Today</h2>
          <p className="text-xl text-[#E6E6FA] mb-8">Experience bold beauty transformations that turn heads</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-[#8A2BE2] text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-[#6A0DAD] transition inline-block shadow-lg">
              Book Appointment
            </Link>
            <Link href="/services" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-white hover:text-[#6A0DAD] transition inline-block">
              View Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
