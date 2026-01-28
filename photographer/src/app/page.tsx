import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Full Screen Image */}
      <section className="relative h-screen flex items-center justify-center">
        <Image
          src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1920&q=80"
          alt="Photography"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-light text-white mb-6 tracking-widest">
            LENS & LIGHT
          </h1>
          <div className="w-24 h-px bg-white mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl text-white font-light mb-12 tracking-wide">
            Capturing Moments That Last Forever
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/portfolio" className="bg-white text-gray-900 px-10 py-4 font-light hover:bg-gray-100 transition tracking-wide">
              View Portfolio
            </Link>
            <Link href="/contact" className="border-2 border-white text-white px-10 py-4 font-light hover:bg-white hover:text-gray-900 transition tracking-wide">
              Book a Session
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light mb-4 tracking-widest text-gray-900">FEATURED WORK</h2>
            <div className="w-16 h-px bg-gray-900 mx-auto mb-4"></div>
            <p className="text-gray-600 font-light">A selection of recent projects</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80", title: "Wedding Photography", category: "Weddings" },
              { img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80", title: "Portrait Session", category: "Portraits" },
              { img: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80", title: "Corporate Event", category: "Events" }
            ].map((work, i) => (
              <div key={i} className="group relative aspect-[4/5] overflow-hidden">
                <Image
                  src={work.img}
                  alt={work.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-gray-300 text-sm font-light mb-2 tracking-widest">{work.category}</p>
                    <h3 className="text-white text-2xl font-light tracking-wide">{work.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24">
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
              <h2 className="text-4xl font-light mb-6 tracking-widest text-gray-900">ABOUT ME</h2>
              <div className="w-16 h-px bg-gray-900 mb-6"></div>
              <p className="text-lg text-gray-600 font-light mb-6 leading-relaxed">
                With over 10 years of experience in professional photography, I specialize in capturing authentic moments that tell compelling stories.
              </p>
              <p className="text-lg text-gray-600 font-light mb-8 leading-relaxed">
                My approach combines technical expertise with artistic vision, ensuring every image reflects the unique essence of the moment.
              </p>
              <Link href="/about" className="inline-block border-2 border-gray-900 text-gray-900 px-8 py-3 font-light hover:bg-gray-900 hover:text-white transition tracking-wide">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light mb-4 tracking-widest text-gray-900">SERVICES</h2>
            <div className="w-16 h-px bg-gray-900 mx-auto mb-4"></div>
            <p className="text-gray-600 font-light">Professional photography for every occasion</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Wedding Photography", desc: "Capturing your special day with elegance and emotion", price: "From $2,500" },
              { title: "Portrait Sessions", desc: "Professional portraits for individuals and families", price: "From $500" },
              { title: "Event Coverage", desc: "Comprehensive coverage for corporate and private events", price: "From $1,200" }
            ].map((service, i) => (
              <div key={i} className="text-center">
                <h3 className="text-2xl font-light mb-4 tracking-wide text-gray-900">{service.title}</h3>
                <p className="text-gray-600 font-light mb-4 leading-relaxed">{service.desc}</p>
                <p className="text-gray-900 font-light tracking-wide">{service.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-2xl font-light italic mb-8 leading-relaxed">
            "Exceptional talent and professionalism. The photos exceeded all our expectations and captured the essence of our day perfectly."
          </p>
          <div className="w-16 h-px bg-white mx-auto mb-4"></div>
          <p className="text-gray-400 font-light tracking-wide">Sarah & Michael Thompson</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-light mb-6 tracking-widest text-gray-900">LET'S CREATE TOGETHER</h2>
          <div className="w-16 h-px bg-gray-900 mx-auto mb-6"></div>
          <p className="text-xl text-gray-600 font-light mb-12">
            Ready to capture your special moments?
          </p>
          <Link href="/contact" className="inline-block bg-gray-900 text-white px-12 py-4 font-light hover:bg-gray-800 transition tracking-wide">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
