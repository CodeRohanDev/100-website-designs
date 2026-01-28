import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center">
        <Image
          src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1920&q=80"
          alt="Photography"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <div className="max-w-3xl">
            <div className="inline-block border-2 border-amber-500 px-6 py-2 mb-6">
              <span className="text-amber-500 font-bold tracking-widest">PREMIUM PHOTOGRAPHY</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight">
              ELITE<br />
              <span className="text-amber-500">LENS</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 mb-10 leading-relaxed">
              Sophisticated photography for those who demand excellence. Every frame tells a story of elegance and distinction.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/portfolio" className="bg-amber-500 text-slate-950 px-10 py-4 font-bold hover:bg-amber-600 transition text-center">
                VIEW PORTFOLIO
              </Link>
              <Link href="/contact" className="border-2 border-amber-500 text-amber-500 px-10 py-4 font-bold hover:bg-amber-500 hover:text-slate-950 transition text-center">
                BOOK NOW
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-white">FEATURED WORK</h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto mb-4"></div>
            <p className="text-slate-400 text-lg">Excellence in every capture</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80", title: "Luxury Weddings", category: "WEDDINGS" },
              { img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80", title: "Executive Portraits", category: "CORPORATE" },
              { img: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80", title: "Premium Events", category: "EVENTS" }
            ].map((work, i) => (
              <div key={i} className="group relative aspect-[3/4] overflow-hidden">
                <Image
                  src={work.img}
                  alt={work.title}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <p className="text-amber-500 text-sm font-bold mb-2 tracking-widest">{work.category}</p>
                    <h3 className="text-white text-2xl font-bold">{work.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[600px]">
              <Image
                src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80"
                alt="Photographer"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 border-4 border-amber-500"></div>
            </div>
            <div>
              <h2 className="text-5xl font-bold mb-6 text-white">ABOUT ELITE LENS</h2>
              <div className="w-24 h-1 bg-amber-500 mb-6"></div>
              <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                With over 15 years of experience serving high-profile clients, Elite Lens has become synonymous with premium photography that exceeds expectations.
              </p>
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                We specialize in creating sophisticated visual narratives for luxury weddings, corporate executives, and exclusive events.
              </p>
              <Link href="/about" className="inline-block border-2 border-amber-500 text-amber-500 px-8 py-3 font-bold hover:bg-amber-500 hover:text-slate-950 transition">
                LEARN MORE
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-white">PREMIUM SERVICES</h2>
            <div className="w-24 h-1 bg-amber-500 mx-auto mb-4"></div>
            <p className="text-slate-400 text-lg">Tailored to perfection</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Luxury Weddings", desc: "Comprehensive coverage for your extraordinary day", price: "From $5,000" },
              { title: "Executive Portraits", desc: "Professional imagery for corporate leaders", price: "From $1,500" },
              { title: "Premium Events", desc: "Exclusive coverage for high-end occasions", price: "From $3,000" }
            ].map((service, i) => (
              <div key={i} className="bg-slate-950 p-8 border border-amber-500/20 hover:border-amber-500 transition">
                <h3 className="text-2xl font-bold mb-4 text-white">{service.title}</h3>
                <p className="text-slate-400 mb-6 leading-relaxed">{service.desc}</p>
                <p className="text-amber-500 font-bold text-xl">{service.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 bg-slate-950 border-y border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "15+", label: "YEARS" },
              { number: "1000+", label: "CLIENTS" },
              { number: "50+", label: "AWARDS" },
              { number: "100%", label: "SATISFACTION" }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-5xl font-bold text-amber-500 mb-2">{stat.number}</div>
                <div className="text-slate-400 font-semibold tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-2xl font-medium italic mb-8 leading-relaxed text-slate-300">
            "Elite Lens delivered beyond our expectations. The attention to detail and professionalism was unmatched. These are not just photographs, they are works of art."
          </p>
          <div className="w-24 h-1 bg-amber-500 mx-auto mb-4"></div>
          <p className="text-slate-400 font-semibold">— Victoria Sterling, CEO</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-amber-600 to-amber-500">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold text-slate-950 mb-6">READY FOR EXCELLENCE?</h2>
          <p className="text-xl text-slate-900 mb-12 font-medium">
            Let's create something extraordinary together
          </p>
          <Link href="/contact" className="inline-block bg-slate-950 text-amber-500 px-12 py-4 font-bold hover:bg-slate-900 transition">
            CONTACT US
          </Link>
        </div>
      </section>
    </div>
  );
}
