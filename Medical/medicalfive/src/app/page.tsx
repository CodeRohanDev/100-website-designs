import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="relative h-screen">
        <Image src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=1920&q=80" alt="Women's Health" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-rose-900/90 to-purple-900/60"></div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 text-white">
            <h1 className="text-6xl md:text-8xl font-bold mb-6">Your Health,<br /><span className="text-rose-400">Your Journey</span></h1>
            <p className="text-2xl md:text-3xl mb-10 max-w-2xl">Compassionate women's healthcare at every stage of life</p>
            <Link href="/contact" className="inline-block bg-gradient-to-r from-rose-500 to-purple-500 text-white px-12 py-4 text-lg font-bold rounded-full hover:shadow-2xl transition">SCHEDULE APPOINTMENT</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4 text-gray-900">Comprehensive Women's Care</h2>
            <div className="w-24 h-2 bg-gradient-to-r from-rose-500 to-purple-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Personalized healthcare designed specifically for women's unique needs</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Expert Physicians", desc: "Board-certified OB/GYNs and women's health specialists", icon: "👩‍⚕️" },
              { title: "Holistic Approach", desc: "Treating the whole person, not just symptoms", icon: "🌸" },
              { title: "Comfortable Environment", desc: "Welcoming, spa-like atmosphere", icon: "💆" }
            ].map((feature, i) => (
              <div key={i} className="text-center p-8 bg-gradient-to-br from-rose-50 to-purple-50 rounded-2xl shadow-lg hover:shadow-xl transition">
                <div className="text-6xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-rose-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-16 text-gray-900">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🤰", title: "Obstetrics", desc: "Prenatal & maternity care" },
              { icon: "🌺", title: "Gynecology", desc: "Annual exams & screenings" },
              { icon: "💊", title: "Family Planning", desc: "Birth control & counseling" },
              { icon: "🌡️", title: "Menopause Care", desc: "Hormone therapy & support" },
              { icon: "🔬", title: "Fertility Services", desc: "Conception support" },
              { icon: "💝", title: "Wellness Exams", desc: "Preventive health screenings" },
              { icon: "🧘", title: "Pelvic Health", desc: "Physical therapy available" },
              { icon: "🩺", title: "Breast Health", desc: "Mammography referrals" }
            ].map((service, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition text-center">
                <div className="text-5xl mb-3">{service.icon}</div>
                <h3 className="font-bold text-lg mb-2 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/services" className="inline-block bg-gradient-to-r from-rose-500 to-purple-500 text-white px-10 py-3 font-bold rounded-full hover:shadow-xl transition">VIEW ALL SERVICES</Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <Image src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80" alt="Care" fill className="object-cover" />
            </div>
            <div>
              <h2 className="text-5xl font-bold mb-6 text-gray-900">Empowering Women's Health</h2>
              <div className="w-24 h-2 bg-gradient-to-r from-rose-500 to-purple-500 mb-6"></div>
              <p className="text-xl mb-6 text-gray-600 leading-relaxed">
                At Serenity, we believe every woman deserves compassionate, comprehensive healthcare. Our team provides personalized care in a comfortable, supportive environment where you feel heard and respected.
              </p>
              <Link href="/about" className="inline-block bg-purple-600 text-white px-8 py-3 font-bold rounded-full hover:bg-purple-700 transition">LEARN MORE</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-rose-500 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-6">Your Wellness Matters</h2>
          <p className="text-2xl mb-10">Schedule your appointment today</p>
          <Link href="/contact" className="inline-block bg-white text-rose-600 px-12 py-4 text-lg font-bold rounded-full hover:bg-gray-100 transition shadow-2xl">BOOK NOW</Link>
        </div>
      </section>
    </div>
  );
}
