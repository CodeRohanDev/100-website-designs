import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative h-screen">
        <Image src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1920&q=80" alt="Medical" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-sky-900/90 to-sky-900/40"></div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 text-white">
            <h1 className="text-6xl md:text-7xl font-bold mb-6">Your Family's<br /><span className="text-sky-400">Health Partner</span></h1>
            <p className="text-2xl md:text-3xl mb-10 max-w-2xl">Comprehensive medical care for all ages</p>
            <Link href="/contact" className="inline-block bg-sky-500 text-white px-12 py-4 text-lg font-bold rounded-full hover:bg-sky-600 transition">BOOK APPOINTMENT</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Why Choose Us</h2>
            <div className="w-24 h-2 bg-sky-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Experienced physicians providing personalized care for your entire family</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Experienced Doctors", desc: "Board-certified physicians with years of experience", icon: "👨‍⚕️" },
              { title: "Modern Facilities", desc: "State-of-the-art medical equipment and technology", icon: "🏥" },
              { title: "Patient-Centered", desc: "Personalized care tailored to your needs", icon: "❤️" }
            ].map((feature, i) => (
              <div key={i} className="text-center p-8 bg-sky-50 rounded-xl shadow-lg hover:shadow-xl transition">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-sky-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-16 text-gray-900">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🩺", title: "Primary Care", desc: "Routine checkups and preventive care" },
              { icon: "💉", title: "Vaccinations", desc: "Immunizations for all ages" },
              { icon: "🔬", title: "Lab Services", desc: "On-site diagnostic testing" },
              { icon: "👶", title: "Pediatrics", desc: "Specialized care for children" },
              { icon: "🧓", title: "Geriatrics", desc: "Senior health management" },
              { icon: "💊", title: "Chronic Care", desc: "Diabetes, hypertension management" },
              { icon: "🏃", title: "Sports Medicine", desc: "Injury prevention and treatment" },
              { icon: "🩹", title: "Minor Procedures", desc: "Stitches, wound care" }
            ].map((service, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition text-center">
                <div className="text-5xl mb-3">{service.icon}</div>
                <h3 className="font-bold text-lg mb-2 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/services" className="inline-block bg-sky-600 text-white px-10 py-3 font-bold rounded-full hover:bg-sky-700 transition">VIEW ALL SERVICES</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Patient Testimonials</h2>
            <div className="w-24 h-2 bg-sky-500 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { text: "Dr. Smith and the entire team are wonderful. They take time to listen and provide excellent care for my whole family.", author: "Sarah Johnson", rating: "⭐⭐⭐⭐⭐" },
              { text: "Best medical practice I've been to. Professional, caring, and always available when we need them.", author: "Michael Chen", rating: "⭐⭐⭐⭐⭐" }
            ].map((review, i) => (
              <div key={i} className="bg-sky-50 p-8 rounded-xl shadow-lg border-l-4 border-sky-500">
                <p className="text-2xl mb-4">{review.rating}</p>
                <p className="text-lg text-gray-700 mb-4 italic">"{review.text}"</p>
                <p className="font-bold text-sky-600">— {review.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-sky-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-2xl mb-10">Schedule your appointment today</p>
          <Link href="/contact" className="inline-block bg-white text-sky-600 px-12 py-4 text-lg font-bold rounded-full hover:bg-gray-100 transition">BOOK NOW</Link>
        </div>
      </section>
    </div>
  );
}
