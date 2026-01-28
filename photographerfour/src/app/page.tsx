import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-coral-50">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-teal-100 text-teal-700 px-4 py-2 rounded-full mb-6 font-semibold">
                Creative Photography
              </div>
              <h1 className="text-6xl md:text-7xl font-bold text-gray-900 mb-6">
                Artisan<br />
                <span className="text-teal-600">Shots</span>
              </h1>
              <p className="text-xl text-gray-600  text-zinc-600 dark:text-zinc-400">
                Where creativity meets technical excellence. We craft visual stories that inspire, engage, and captivate.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/portfolio" className="bg-teal-600 text-white px-8 py-4 rounded-full hover:bg-teal-700 transition text-center font-semibold">
                  View Portfolio
                </Link>
                <Link href="/contact" className="border-2 border-teal-600 text-teal-600 px-8 py-4 rounded-full hover:bg-teal-50 transition text-center font-semibold">
                  Get Started
                </Link>
              </div>
            </div>
            <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80"
                alt="Photography"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Featured Work</h2>
            <p className="text-xl text-gray-600">Creative captures that tell stories</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80", title: "Creative Weddings", color: "from-teal-500 to-cyan-500" },
              { img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80", title: "Artistic Portraits", color: "from-coral-500 to-pink-500" },
              { img: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80", title: "Event Stories", color: "from-purple-500 to-indigo-500" }
            ].map((work, i) => (
              <div key={i} className="group relative aspect-square overflow-hidden rounded-3xl shadow-lg">
                <Image
                  src={work.img}
                  alt={work.title}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-700"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${work.color} opacity-0 group-hover:opacity-80 transition duration-300`}>
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="text-white text-3xl font-bold">{work.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80"
                alt="Photographer"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-5xl font-bold mb-6 text-gray-900">Creative Vision</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                I'm a photographer who believes in pushing creative boundaries. Every project is an opportunity to create something unique and memorable.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                With a background in fine arts and 7 years of professional photography experience, I bring an artistic perspective to every shoot.
              </p>
              <Link href="/about" className="inline-block bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-8 py-4 rounded-full hover:shadow-lg transition font-semibold">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">What I Offer</h2>
            <p className="text-xl text-gray-600">Creative photography services</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Creative Weddings", desc: "Artistic wedding photography with a unique perspective", gradient: "from-teal-500 to-cyan-500" },
              { title: "Artistic Portraits", desc: "Expressive portraits that capture personality", gradient: "from-coral-500 to-pink-500" },
              { title: "Brand Photography", desc: "Creative visual content for modern brands", gradient: "from-purple-500 to-indigo-500" }
            ].map((service, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition">
                <div className={`w-16 h-16 bg-gradient-to-r ${service.gradient} rounded-2xl mb-6`}></div>
                <h3 className="text-2xl font-bold mb-4 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 bg-gradient-to-r from-teal-600 to-cyan-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-2xl font-medium italic mb-8 leading-relaxed">
            "Working with Artisan Shots was incredible. The creativity and attention to detail resulted in photos that exceeded our wildest expectations."
          </p>
          <p className="text-teal-100 font-semibold">— Emma & James</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-6 text-gray-900">Let's Create Together</h2>
          <p className="text-xl text-gray-600 mb-12">
            Ready to bring your vision to life?
          </p>
          <Link href="/contact" className="inline-block bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-12 py-4 rounded-full hover:shadow-lg transition font-semibold">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
