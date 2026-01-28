import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center">
        <Image
          src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1920&q=80"
          alt="Nature Photography"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/70 to-stone-900/30"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-serif text-stone-50 mb-6">
              Natural Frames
            </h1>
            <p className="text-xl md:text-2xl text-stone-200 mb-8 leading-relaxed">
              Capturing life's authentic moments with warmth, honesty, and natural beauty
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/portfolio" className="bg-amber-700 text-white px-10 py-4 hover:bg-amber-800 transition text-center">
                View My Work
              </Link>
              <Link href="/contact" className="border-2 border-stone-50 text-stone-50 px-10 py-4 hover:bg-stone-50 hover:text-stone-900 transition text-center">
                Book a Session
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4 text-stone-800">Recent Work</h2>
            <p className="text-stone-600">Stories captured in their natural essence</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80", title: "Outdoor Wedding", desc: "A celebration under open skies" },
              { img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80", title: "Family Portraits", desc: "Genuine connections captured naturally" },
              { img: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80", title: "Nature Sessions", desc: "Beauty in the great outdoors" },
              { img: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&q=80", title: "Lifestyle Photography", desc: "Authentic moments, real emotions" }
            ].map((work, i) => (
              <div key={i} className="group relative aspect-[4/3] overflow-hidden rounded-lg">
                <Image
                  src={work.img}
                  alt={work.title}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <h3 className="text-white text-2xl font-serif mb-2">{work.title}</h3>
                    <p className="text-stone-300">{work.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-serif mb-6 text-stone-800">About My Approach</h2>
              <p className="text-lg text-stone-700 mb-6 leading-relaxed">
                I believe the best photographs happen when people feel comfortable being themselves. My approach is relaxed, natural, and focused on capturing genuine moments rather than forced poses.
              </p>
              <p className="text-lg text-stone-700 mb-8 leading-relaxed">
                Whether it's a wedding, family session, or personal portrait, I work to create an environment where authentic emotions can shine through.
              </p>
              <Link href="/about" className="inline-block bg-amber-700 text-white px-8 py-3 hover:bg-amber-800 transition">
                Learn More
              </Link>
            </div>
            <div className="relative h-[500px] rounded-lg overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80"
                alt="Photographer"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif mb-4 text-stone-800">What I Offer</h2>
            <p className="text-stone-600">Photography services for life's special moments</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Weddings", desc: "Natural, heartfelt coverage of your special day", icon: "💍" },
              { title: "Families", desc: "Authentic portraits celebrating your connections", icon: "👨‍👩‍👧‍👦" },
              { title: "Lifestyle", desc: "Real moments in beautiful, natural settings", icon: "🌿" }
            ].map((service, i) => (
              <div key={i} className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-serif mb-4 text-stone-800">{service.title}</h3>
                <p className="text-stone-600 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 bg-stone-800 text-stone-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-2xl font-serif italic mb-8 leading-relaxed">
            "Working with Natural Frames was an absolute joy. The photos captured our family exactly as we are - genuine, warm, and full of love."
          </p>
          <p className="text-stone-400">— The Martinez Family</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-amber-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif mb-6 text-stone-800">Let's Create Together</h2>
          <p className="text-xl text-stone-700 mb-12">
            Ready to capture your story in its natural beauty?
          </p>
          <Link href="/contact" className="inline-block bg-amber-700 text-white px-12 py-4 hover:bg-amber-800 transition">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
