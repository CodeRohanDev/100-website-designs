import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[700px] flex items-center justify-center text-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=1920&q=80"
          alt="Minimalist salon interior"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#006666]/90 to-[#008080]/90"></div>
        <div className="relative z-10 max-w-4xl px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-wider">
            PURE SALON
          </h1>
          <p className="text-xl md:text-2xl text-white mb-4 font-light">
            Simplicity. Elegance. Beauty.
          </p>
          <p className="text-lg text-white mb-8 max-w-2xl mx-auto font-light">
            Experience the art of minimalist beauty. Clean lines, sophisticated style, and exceptional service.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-white text-[#008080] px-8 py-4 text-lg font-bold hover:bg-[#F5F5F5] transition">
              BOOK NOW
            </Link>
            <Link href="/services" className="bg-transparent border-2 border-white text-white px-8 py-4 text-lg font-bold hover:bg-white hover:text-[#008080] transition">
              VIEW SERVICES
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="text-5xl mb-4">◼</div>
              <h3 className="text-2xl font-bold mb-3 text-[#008080] tracking-wider">CLEAN DESIGN</h3>
              <p className="text-gray-600 font-light">Minimalist approach to maximum beauty</p>
            </div>
            <div className="p-6">
              <div className="text-5xl mb-4">◻</div>
              <h3 className="text-2xl font-bold mb-3 text-[#008080] tracking-wider">PRECISION</h3>
              <p className="text-gray-600 font-light">Attention to every detail matters</p>
            </div>
            <div className="p-6">
              <div className="text-5xl mb-4">◾</div>
              <h3 className="text-2xl font-bold mb-3 text-[#008080] tracking-wider">SOPHISTICATION</h3>
              <p className="text-gray-600 font-light">Refined elegance in every service</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80"
                alt="About Pure Salon"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold mb-6 text-[#008080] tracking-wider">ABOUT PURE SALON</h2>
              <p className="text-gray-700 mb-4 font-light">
                For over 15 years, we've been perfecting the art of minimalist beauty. Our approach focuses on clean lines, precision, and timeless elegance.
              </p>
              <p className="text-gray-700 mb-6 font-light">
                We believe that true beauty lies in simplicity. Every service is delivered with meticulous attention to detail and a commitment to excellence.
              </p>
              <Link href="/about" className="bg-[#008080] text-white px-6 py-3 font-bold hover:bg-[#006666] transition inline-block">
                LEARN MORE
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-[#333333] tracking-wider">OUR SERVICES</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto font-light">
            Essential beauty services delivered with precision and care.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {[
              { title: "HAIR STYLING", desc: "Expert cuts, colors, and treatments for refined looks", icon: "✂" },
              { title: "SPA SERVICES", desc: "Relaxing facials and body treatments for wellness", icon: "◆" },
              { title: "NAIL CARE", desc: "Manicures, pedicures, and elegant nail designs", icon: "◇" }
            ].map((service, i) => (
              <div key={i} className="bg-[#F5F5F5] p-8 hover:bg-white hover:shadow-lg transition border border-gray-200">
                <div className="text-4xl mb-4 text-[#008080]">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-[#008080] tracking-wider">{service.title}</h3>
                <p className="text-gray-600 mb-4 font-light">{service.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link href="/services" className="bg-[#008080] text-white px-8 py-4 text-lg font-bold hover:bg-[#006666] transition inline-block">
              VIEW ALL SERVICES
            </Link>
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="py-20 bg-[#333333]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-white tracking-wider">SPECIAL OFFERS</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-[#008080] p-8 text-white">
              <h3 className="text-2xl font-bold mb-4 tracking-wider">NEW CLIENT SPECIAL</h3>
              <p className="text-xl mb-4">20% OFF YOUR FIRST VISIT</p>
              <p className="mb-6 font-light">Experience minimalist beauty at a special introductory rate.</p>
              <Link href="/contact" className="bg-white text-[#008080] px-6 py-3 font-bold hover:bg-[#F5F5F5] transition inline-block">
                CLAIM OFFER
              </Link>
            </div>
            <div className="bg-[#006666] p-8 text-white">
              <h3 className="text-2xl font-bold mb-4 tracking-wider">REFER A FRIEND</h3>
              <p className="text-xl mb-4">GET $25 CREDIT FOR EACH REFERRAL</p>
              <p className="mb-6 font-light">Share the Pure experience and earn rewards for every friend you bring.</p>
              <Link href="/contact" className="bg-white text-[#006666] px-6 py-3 font-bold hover:bg-[#F5F5F5] transition inline-block">
                LEARN MORE
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#008080] tracking-wider">OUR WORK</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400&q=80",
              "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=400&q=80",
              "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80",
              "https://images.unsplash.com/photo-1595475884562-073c30d45670?w=400&q=80"
            ].map((src, i) => (
              <div key={i} className="aspect-square relative overflow-hidden">
                <Image src={src} alt={`Gallery ${i + 1}`} fill className="object-cover" />
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link href="/gallery" className="text-[#008080] font-bold text-lg hover:text-[#006666]">
              VIEW FULL GALLERY →
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-20 bg-[#F5F5F5]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#008080] tracking-wider">CLIENT FEEDBACK</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "JAMES BROWN", text: "Top-notch service from start to finish. The team made me feel welcome and comfortable.", rating: 5 },
              { name: "ROBERT WILLIAMS", text: "Best salon in town! The attention to detail and customer service is unmatched.", rating: 5 },
              { name: "SARAH JOHNSON", text: "Clean, professional, and sophisticated. Exactly what I was looking for.", rating: 5 }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-6 border border-gray-200">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <span key={j} className="text-[#008080] text-xl">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic font-light">"{testimonial.text}"</p>
                <p className="font-bold text-[#008080] tracking-wider">- {testimonial.name}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/testimonials" className="text-[#008080] font-bold hover:text-[#006666]">READ MORE →</Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-[#008080] mb-2">5000+</div>
              <p className="text-gray-600 font-light">HAPPY CLIENTS</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-[#008080] mb-2">15+</div>
              <p className="text-gray-600 font-light">YEARS EXPERIENCE</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-[#008080] mb-2">20+</div>
              <p className="text-gray-600 font-light">EXPERT STYLISTS</p>
            </div>
            <div>
              <div className="text-5xl font-bold text-[#008080] mb-2">4.9</div>
              <p className="text-gray-600 font-light">AVERAGE RATING</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="py-20 bg-[#333333]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-white tracking-wider">MEET OUR TEAM</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "SARAH JOHNSON", role: "MASTER STYLIST", exp: "15 YEARS" },
              { name: "MICHAEL CHEN", role: "COLOR SPECIALIST", exp: "12 YEARS" },
              { name: "EMMA DAVIS", role: "SPA DIRECTOR", exp: "10 YEARS" }
            ].map((member, i) => (
              <div key={i} className="text-center">
                <div className="w-40 h-40 bg-[#008080] mx-auto mb-4"></div>
                <h3 className="text-xl font-bold text-white mb-2 tracking-wider">{member.name}</h3>
                <p className="text-gray-400 mb-1">{member.role}</p>
                <p className="text-gray-500 font-light">{member.exp} EXPERIENCE</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/about" className="text-white font-bold hover:text-[#008080]">MEET THE FULL TEAM →</Link>
          </div>
        </div>
      </section>

      {/* Blog/Tips Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#008080] tracking-wider">BEAUTY INSIGHTS</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "MINIMALIST HAIR TRENDS", desc: "Discover timeless styles that never go out of fashion" },
              { title: "ESSENTIAL HAIR CARE", desc: "Keep your hair healthy with these simple routines" },
              { title: "STYLE GUIDE", desc: "Everything you need to know for your next appointment" }
            ].map((post, i) => (
              <div key={i} className="bg-[#F5F5F5] p-6 border border-gray-200">
                <h3 className="text-xl font-bold mb-3 text-[#008080] tracking-wider">{post.title}</h3>
                <p className="text-gray-600 mb-4 font-light">{post.desc}</p>
                <a href="#" className="text-[#008080] font-bold hover:text-[#006666]">READ MORE →</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#333333] text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-white mb-6 tracking-wider">READY FOR A CHANGE?</h2>
          <p className="text-xl text-gray-400 mb-8 font-light">Experience minimalist beauty at its finest</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="bg-[#008080] text-white px-8 py-4 text-lg font-bold hover:bg-[#006666] transition inline-block">
              BOOK APPOINTMENT
            </Link>
            <Link href="/services" className="bg-transparent border-2 border-white text-white px-8 py-4 text-lg font-bold hover:bg-white hover:text-[#008080] transition inline-block">
              VIEW SERVICES
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
