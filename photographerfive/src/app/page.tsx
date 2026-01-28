import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center">
        <Image
          src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80"
          alt="Photography"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-rose-950/80 to-rose-950/40"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <div className="max-w-2xl">
            <h1 className="text-6xl md:text-8xl font-serif italic text-neutral-50 mb-6">
              Refined<br />Moments
            </h1>
            <p className="text-xl md:text-2xl text-neutral-200 mb-10 leading-relaxed">
              Timeless photography capturing elegance, grace, and the beauty of life's most precious moments
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/portfolio" className="bg-rose-800 text-neutral-50 px-10 py-4 hover:bg-rose-900 transition text-center">
                View Portfolio
              </Link>
              <Link href="/contact" className="border-2 border-neutral-50 text-neutral-50 px-10 py-4 hover:bg-neutral-50 hover:text-rose-900 transition text-center">
                Inquire
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif italic mb-4 text-rose-900">Featured Work</h2>
            <div className="w-24 h-px bg-rose-800 mx-auto mb-4"></div>
            <p className="text-neutral-600">A selection of timeless captures</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80", title: "Elegant Weddings", desc: "Sophisticated celebration photography" },
              { img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80", title: "Refined Portraits", desc: "Timeless individual and family portraits" },
              { img: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80", title: "Distinguished Events", desc: "Elegant event documentation" },
              { img: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80", title: "Fine Art", desc: "Artistic photography with classic appeal" }
            ].map((work, i) => (
              <div key={i} className="group relative aspect-[4/3] overflow-hidden">
                <Image
                  src={work.img}
                  alt={work.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-rose-950/90 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="text-neutral-50 text-3xl font-serif italic mb-2">{work.title}</h3>
                    <p className="text-neutral-300">{work.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-neutral-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[600px]">
              <Image
                src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80"
                alt="Photographer"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-5xl font-serif italic mb-6 text-rose-900">About Me</h2>
              <div className="w-24 h-px bg-rose-800 mb-6"></div>
              <p className="text-lg text-neutral-700 mb-6 leading-relaxed">
                With over 12 years of experience in fine art photography, I specialize in creating timeless images that embody elegance and sophistication.
              </p>
              <p className="text-lg text-neutral-700 mb-8 leading-relaxed">
                My approach combines classical composition with modern technique, resulting in photographs that are both contemporary and enduring.
              </p>
              <Link href="/about" className="inline-block border-2 border-rose-800 text-rose-800 px-8 py-3 hover:bg-rose-800 hover:text-neutral-50 transition">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-serif italic mb-4 text-rose-900">Services</h2>
            <div className="w-24 h-px bg-rose-800 mx-auto mb-4"></div>
            <p className="text-neutral-600">Elegant photography for discerning clients</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Weddings", desc: "Sophisticated coverage of your celebration", price: "From $3,200" },
              { title: "Portraits", desc: "Timeless individual and family portraits", price: "From $650" },
              { title: "Events", desc: "Elegant documentation of special occasions", price: "From $1,500" }
            ].map((service, i) => (
              <div key={i} className="bg-neutral-50 p-8 border border-rose-900/10 hover:border-rose-800 transition">
                <h3 className="text-2xl font-serif italic mb-4 text-rose-900">{service.title}</h3>
                <p className="text-neutral-600 mb-6 leading-relaxed">{service.desc}</p>
                <p className="text-rose-800 font-medium">{service.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 bg-rose-950 text-neutral-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-2xl font-serif italic mb-8 leading-relaxed">
            "The photographs are absolutely stunning. Every image captures the elegance and emotion of our day with such grace and artistry."
          </p>
          <div className="w-24 h-px bg-rose-700 mx-auto mb-4"></div>
          <p className="text-neutral-300">— Catherine & Alexander</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-neutral-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-serif italic mb-6 text-rose-900">Begin Your Journey</h2>
          <div className="w-24 h-px bg-rose-800 mx-auto mb-6"></div>
          <p className="text-xl text-neutral-700 mb-12">
            Let's create timeless memories together
          </p>
          <Link href="/contact" className="inline-block bg-rose-800 text-neutral-50 px-12 py-4 hover:bg-rose-900 transition">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
