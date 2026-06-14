import Link from 'next/link'
import { Button } from '@/components/ui'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import prisma from '@/lib/prisma'
import { formatCurrency } from '@/lib/utils'

export const dynamic = 'force-dynamic'

async function getHomepageServices() {
  try {
    return await prisma.service.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: 'asc' },
      include: {
        items: {
          where: { isActive: true },
          orderBy: { sortOrder: 'asc' },
          take: 6,
        },
      },
    })
  } catch (err) {
    console.error('HomePage: prisma.service.findMany failed', err)
    return []
  }
}

export default async function HomePage() {
  const servicesData = await getHomepageServices()

  const services = servicesData.map(service => ({
  ...service,
    items: service.items.map(item => ({
    ...item,
      price: Number(item.price),
    })),
  }))

  // WhatsApp links — no login needed
  const waAbuja = `https://wa.me/2348054713393?text=${encodeURIComponent('Hi Shipshape Abuja! I want to book laundry pickup. Address: ')}`
  const waIfe = `https://wa.me/234815708         0489?text=${encodeURIComponent('Hi Shipshape Ife! I want to book laundry pickup. Address: ')}`

  const features = [
    {
      title: 'Free Pickup & Delivery',
      description: 'We come to you. Schedule on WhatsApp in 30 seconds.',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
        </svg>
      ),
    },
    {
      title: '48-Hour Turnaround',
      description: 'Quick service without compromising on quality or care.',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: 'Real Shops, Real People',
      description: 'Karu, Abuja & OAU Gate, Ife. Call us anytime.',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
    },
    {
      title: 'No Login Needed',
      description: 'Book on WhatsApp. Track with phone number. That’s it.',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
    },
  ]

  return (
    <div className="min-h-screen flex-col">
      <Header user={null} />

      <main className="flex-1">
        {/* Hero Section with Video Background */}
        <section className="relative min-h-[90vh] flex items-center overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1545173168-9f1947eebb7f?q=80&w=2071"
          >
            <source
              src="https://assets.mixkit.co/videos/20241/20241-720.mp4"
              type="video/mp4"
            />
          </video>

          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/70 to-slate-900/90" />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/20 via-transparent to-green-900/20" />

          <div className="relative z-10 mx-auto max-w-6xl px-6 py-32 w-full">
            <div className="max-w-3xl">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight opacity-0 animate-fade-in-up">
                We handle the laundry.
                <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400">
                  You enjoy the time.
                </span>
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed max-w-xl opacity-0 animate-fade-in-up delay-100">
                Premium laundry with free pickup in Karu & OAU Gate.
                No login. Just WhatsApp us.
              </p>

              <p className="mt-4 text-base sm:text-lg text-green-300 italic font-medium tracking-wide opacity-0 animate-fade-in-up delay-150">
                "Cleanness breeds emotional intelligence"
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-4 opacity-0 animate-fade-in-up delay-200">
                <Link href={waAbuja} target="_blank">
                  <Button size="lg" className="w-full sm:w-auto btn-shine px-8 h-14 text-base shadow-lg shadow-green-600/25 hover:shadow-green-600/40 transition-all">
                    Book Abuja Pickup
                  </Button>
                </Link>
                <Link href={waIfe} target="_blank">
                  <Button size="lg" className="w-full sm:w-auto btn-shine px-8 h-14 text-base shadow-lg shadow-green-600/25 hover:shadow-green-600/40 transition-all bg-emerald-600 hover:bg-emerald-700">
                    Book Ife Pickup
                  </Button>
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm text-slate-400 opacity-0 animate-fade-in-up delay-300">
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Free pickup & delivery
                </span>
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Call: 0805 471 3393 | 0815 708 0489
                </span>
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  shipshapeng@gmail.com
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-24 bg-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full gradient-mesh opacity-50" />
          <div className="mx-auto max-w-6xl px-6 relative">
            <div className="text-center mb-16">
              <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">Simple Process</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3 mb-4">
                How It Works
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Three steps. No login. No stress.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
              {[
                { step: '01', title: 'WhatsApp Us', description: 'Click button. Tell us your address. We confirm pickup time.' },
                { step: '02', title: 'We Pick Up & Clean', description: 'Rider comes to you. Your clothes washed with care.' },
                { step: '03', title: 'We Deliver Back', description: 'Fresh, ironed clothes delivered. Pay on delivery.' },
              ].map((item, index) => (
                <div key={item.step} className="relative group">
                  {index < 2 && (
                    <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-green-200 to-transparent" />
                  )}
                  <div className="relative bg-white rounded-2xl p-8 border-slate-100 hover:border-green-200 hover:shadow-xl hover:shadow-green-500/5 transition-all duration-300 card-hover">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-green-500/25">
                      <span className="text-xl font-bold text-white">{item.step}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-3">{item.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services & Pricing */}
        <section id="pricing" className="py-24 bg-slate-50 gradient-mesh">
          <div className="mx-auto max-w-6xl px-6">
            <div className="text-center mb-16">
              <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">Pricing</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3 mb-4">
                Transparent Pricing
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                Pay per kg or per item. No hidden fees.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <div
                  key={service.id}
                  className="bg-white rounded-2xl border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 card-hover"
                >
                  <div className={`px-6 py-6 ${index === 0? 'bg-gradient-to-r from-green-600 to-green-500' : 'bg-gradient-to-r from-slate-800 to-slate-700'}`}>
                    <h3 className="text-xl font-semibold text-white">{service.name}</h3>
                    <p className="text-sm text-white/70 mt-1">{service.description}</p>
                  </div>

                  <div className="p-6">
                    <div className="divide-y divide-slate-100">
                      {service.items.map((item) => (
                        <div key={item.id} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                          <span className="text-slate-700">{item.name}</span>
                          <span className="font-semibold text-slate-900">
                            {formatCurrency(item.price)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <Link href={waAbuja} target="_blank" className="block mt-6">
                      <Button className="w-full bg-green-600 hover:bg-green-700">
                        Book on WhatsApp
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-24 bg-white">
          <div className="mx-auto max-w-6xl px-6">
            <div className="text-center mb-16">
              <span className="text-green-600 font-semibold text-sm uppercase tracking-wider">Why Choose Us</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3 mb-4">
                Built for Busy Nigerians
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto">
                No app downloads. No passwords. Just clean clothes.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="group p-6 rounded-2xl bg-slate-50 hover:bg-green-50 border-transparent hover:border-green-200 transition-all duration-300 card-hover"
                >
                  <div className="w-12 h-12 rounded-xl bg-green-100 text-green-600 flex items-center justify-center mb-5 group-hover:bg-green-600 group-hover:text-white transition-all duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-green-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-green-600/20 rounded-full blur-3xl" />
          </div>

          <div className="mx-auto max-w-4xl px-6 text-center relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready for Clean Clothes?
            </h2>
            <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
              Tap a button. We handle the rest. Abuja & Ile-Ife.
            </p>
<section className="max-w-4xl mx-auto px-4 py-12">
  <h2 className="text-3xl font-bold text-center mb-6">We Pickup From Your Doorstep</h2>
  <p className="text-center text-gray-600 mb-8">Free pickup + delivery. No app needed. Just tap your area below.</p>
  
  <div className="grid md:grid-cols-2 gap-8 mb-8">
    {/* Abuja Zone */}
    <div className="bg-green-50 border-green-200 rounded-xl p-6">
      <h3 className="text-xl font-bold text-green-800 mb-3">📍 Abuja + FCT</h3>
      <p className="text-sm text-gray-700 mb-4">One WhatsApp line: <span className="font-semibold">0805 471 3393</span></p>
      <div className="flex flex-wrap gap-2 text-sm">
        {['Karu', 'Area 7', 'Area 8', 'Abacha Barracks','Karshi', 'Nyanya', 'Jikwoyi'].map(area => (
          <span key={area} className="bg-white px-3 py-1 rounded-full border-green-300 text-green-800">
            {area}
          </span>
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-3">Expanding to more FCT zones weekly</p>
    </div>

    {/* Ife Zone */}
    <div className="bg-blue-50 border-blue-200 rounded-xl p-6">
      <h3 className="text-xl font-bold text-blue-800 mb-3">📍 OAU Gate, Ile-Ife</h3>
      <p className="text-sm text-gray-700 mb-4">One WhatsApp line: <span className="font-semibold">0 815 708 0489</span></p>
      <div className="flex flex-wrap gap-2 text-sm">
        {['OAU Gate', 'Kosere', 'Navy Base', 'Lagere', 'Ifewara'].map(area => (
          <span key={area} className="bg-white px-3 py-1 rounded-full border-blue-300 text-blue-800">
            {area}
          </span>
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-3">Students + hostels + off-campus covered</p>
    </div>
  </div>

  {/* CTA for other areas */}
  <div className="text-center bg-gray-50 rounded-lg p-6">
    <p className="text-gray-700 font-medium mb-2">Not in your area yet?</p>
    <p className="text-sm text-gray-600 mb-4">Tell us where you live. If we get 20 requests, we’ll launch there next.</p>
    <a 
      href="https://wa.me/2348054713393?text=Hi%20Shipshape%2C%20I%20live%20in%20%5Byour%20area%5D%20and%20want%20laundry%20pickup"
      target="_blank"
      className="inline-block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition"
    >
      Request Your Area on WhatsApp
    </a>
  </div>
</section>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href={waAbuja} target="_blank">
                <Button size="lg" className="btn-shine px-10 h-14 text-base shadow-lg shadow-green-500/25">
                  WhatsApp Abuja Shop
                </Button>
              </Link>
              <Link href={waIfe} target="_blank">
                <Button size="lg" className="px-10 h-14 text-base bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-500/25">
                  WhatsApp Ife Shop
                </Button>
              </Link>
            </div>
            <p className="text-slate-400 text-sm mt-6">
              Email: shipshapeng@gmail.com • No login required
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}