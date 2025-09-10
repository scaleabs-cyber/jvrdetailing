'use client'

import Image from 'next/image'
import { 
  Phone,
  ArrowRight,
  Shield,
  Clock,
  Award,
  MapPin,
  Star,
  CheckCircle,
  ChevronDown,
  Paintbrush,
  Layers,
  Car,
  Zap,
  Wrench
} from 'lucide-react'

import Header from '@/components/Header'
import CTAButton from '@/components/CTAButton'
import ServiceCard from '@/components/ServiceCard'
import Accordion from '@/components/Accordion'
import ReviewCard from '@/components/ReviewCard'
import StickyMobileBar from '@/components/StickyMobileBar'
import FormTabs from '@/components/FormTabs'

export default function HomePage() {

  return (
    <main id="main-content" className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/herojvr.png"
            alt="High-end car detailing for luxury vehicles in New Jersey"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/70 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-white mb-6 leading-tight">
              Precision Car Detailing for{' '}
              <span className="text-brand-red">New Jersey&apos;s</span> Finest Vehicles
            </h1>
            <p className="text-xl text-brand-white mb-8 leading-relaxed">
              Paint correction, ceramic coating, PPF, and interior restoration — executed to concours standards in our climate-controlled studio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <CTAButton
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                size="lg"
              >
                Book Estimate
                <ArrowRight className="ml-2 h-5 w-5" />
              </CTAButton>
              <CTAButton
                href="tel:+1555-JVR-DETAIL"
                variant="outline"
                size="lg"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call Now
              </CTAButton>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By / Badges */}
      <section className="py-12 bg-brand-black-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-8 text-gray-400">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-brand-red" />
              <span className="text-sm font-medium">Fully Insured</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-brand-red" />
              <span className="text-sm font-medium">Climate-Controlled Studio</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-brand-red" />
              <span className="text-sm font-medium">Premium Chemistry</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-black mb-4">
              Premium Detailing Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Specialized treatments for exotic, performance, and luxury vehicles using industry-leading techniques and premium products.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              icon={Paintbrush}
              title="Paint Correction"
              description="Single and two-stage correction to restore your paint to showroom condition."
              features={["Paint depth readings", "Safe correction methods", "Concours finish"]}
              image="/paint-correction.jpg"
              imageAlt="Paint correction process for luxury vehicles"
              learnMoreHref="#process"
            />
            <ServiceCard
              icon={Shield}
              title="Ceramic Coating"
              description="3, 5, and 7-year ceramic coatings with comprehensive warranty coverage."
              features={["Long-term protection", "Enhanced gloss", "Easy maintenance"]}
              image="/ceramic-coating.jpg"
              imageAlt="Ceramic coating application on luxury vehicle"
              learnMoreHref="#process"
            />
            <ServiceCard
              icon={Layers}
              title="Paint Protection Film"
              description="Full front, track pack, and full body PPF installation for ultimate protection."
              features={["Invisible protection", "Self-healing properties", "Professional installation"]}
              image="/ppf-installation.jpg"
              imageAlt="Paint protection film installation"
              learnMoreHref="#process"
            />
            <ServiceCard
              icon={Car}
              title="Interior Restoration"
              description="Steam sanitation, leather repair, and conditioning for pristine interiors."
              features={["Steam cleaning", "Leather conditioning", "Odor elimination"]}
              image="/interior-restoration.jpg"
              imageAlt="Interior restoration and cleaning"
              learnMoreHref="#process"
            />
            <ServiceCard
              icon={Zap}
              title="Wheel & Brake Decon"
              description="Iron fallout removal and coated barrel treatment for perfect wheels."
              features={["Iron decontamination", "Coated protection", "Brake dust removal"]}
              image="/wheel-brake-decon.jpg"
              imageAlt="Wheel and brake decontamination process"
              learnMoreHref="#process"
            />
            <ServiceCard
              icon={Wrench}
              title="Engine Bay Detail"
              description="Safe APC cleaning and professional dressings for show-quality engine bays."
              features={["Safe cleaning agents", "Professional dressings", "Show preparation"]}
              image="/engine-bay-detail.jpg"
              imageAlt="Engine bay detailing and cleaning"
              learnMoreHref="#process"
            />
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-black mb-4">
              Our Professional Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every detail matters. Our systematic approach ensures consistent, exceptional results.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-red rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <h3 className="text-xl font-semibold text-brand-black mb-4">Assess</h3>
              <p className="text-gray-600 mb-4">
                Comprehensive inspection with professional lighting and paint depth readings to create a tailored treatment plan.
              </p>
              <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                  <span className="text-gray-600">Inspection Process</span>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-red rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">2</span>
              </div>
              <h3 className="text-xl font-semibold text-brand-black mb-4">Prepare & Correct</h3>
              <p className="text-gray-600 mb-4">
                Safe wash, decontamination, and precise correction methods to achieve the perfect finish.
              </p>
              <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                  <span className="text-gray-600">Correction Process</span>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-red rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-white">3</span>
              </div>
              <h3 className="text-xl font-semibold text-brand-black mb-4">Protect & Deliver</h3>
              <p className="text-gray-600 mb-4">
                Application of ceramic coating or PPF, proper cure times, and comprehensive aftercare briefing.
              </p>
              <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                  <span className="text-gray-600">Protection Process</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packages / Pricing */}
      <section id="packages" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-black mb-4">
              Service Packages
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the perfect package for your vehicle&apos;s needs and your budget.
            </p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-200">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-200 px-6 py-4 text-left font-semibold text-brand-black">Service</th>
                  <th className="border border-gray-200 px-6 py-4 text-left font-semibold text-brand-black">Core Inclusions</th>
                  <th className="border border-gray-200 px-6 py-4 text-left font-semibold text-brand-black">Duration</th>
                  <th className="border border-gray-200 px-6 py-4 text-left font-semibold text-brand-black">Starting From</th>
                  <th className="border border-gray-200 px-6 py-4 text-center font-semibold text-brand-black">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-200 px-6 py-4 font-medium">Signature Wash</td>
                  <td className="border border-gray-200 px-6 py-4">Premium wash, wheel cleaning, interior vacuum</td>
                  <td className="border border-gray-200 px-6 py-4">2-3 hours</td>
                  <td className="border border-gray-200 px-6 py-4 font-semibold text-brand-red">$150</td>
                  <td className="border border-gray-200 px-6 py-4 text-center">
                    <CTAButton size="sm" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
                      Book Estimate
                    </CTAButton>
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-200 px-6 py-4 font-medium">Interior Reset</td>
                  <td className="border border-gray-200 px-6 py-4">Deep cleaning, leather conditioning, odor treatment</td>
                  <td className="border border-gray-200 px-6 py-4">4-6 hours</td>
                  <td className="border border-gray-200 px-6 py-4 font-semibold text-brand-red">$300</td>
                  <td className="border border-gray-200 px-6 py-4 text-center">
                    <CTAButton size="sm" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
                      Book Estimate
                    </CTAButton>
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-200 px-6 py-4 font-medium">Single-Stage Correction</td>
                  <td className="border border-gray-200 px-6 py-4">Paint correction, polish, protection</td>
                  <td className="border border-gray-200 px-6 py-4">1-2 days</td>
                  <td className="border border-gray-200 px-6 py-4 font-semibold text-brand-red">$800</td>
                  <td className="border border-gray-200 px-6 py-4 text-center">
                    <CTAButton size="sm" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
                      Book Estimate
                    </CTAButton>
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-200 px-6 py-4 font-medium">Two-Stage Correction</td>
                  <td className="border border-gray-200 px-6 py-4">Heavy correction, fine polish, ceramic coating</td>
                  <td className="border border-gray-200 px-6 py-4">2-3 days</td>
                  <td className="border border-gray-200 px-6 py-4 font-semibold text-brand-red">$1,500</td>
                  <td className="border border-gray-200 px-6 py-4 text-center">
                    <CTAButton size="sm" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
                      Book Estimate
                    </CTAButton>
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-200 px-6 py-4 font-medium">Ceramic Coating (3yr)</td>
                  <td className="border border-gray-200 px-6 py-4">Paint prep, 3-year coating, warranty</td>
                  <td className="border border-gray-200 px-6 py-4">2-3 days</td>
                  <td className="border border-gray-200 px-6 py-4 font-semibold text-brand-red">$1,200</td>
                  <td className="border border-gray-200 px-6 py-4 text-center">
                    <CTAButton size="sm" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
                      Book Estimate
                    </CTAButton>
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-200 px-6 py-4 font-medium">PPF Full Front</td>
                  <td className="border border-gray-200 px-6 py-4">Bumper, hood, fenders, mirrors, headlights</td>
                  <td className="border border-gray-200 px-6 py-4">1-2 days</td>
                  <td className="border border-gray-200 px-6 py-4 font-semibold text-brand-red">$2,000</td>
                  <td className="border border-gray-200 px-6 py-4 text-center">
                    <CTAButton size="sm" onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
                      Book Estimate
                    </CTAButton>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-black mb-4">
              Before & After Gallery
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See the dramatic transformations we achieve for our clients&apos; vehicles.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="group cursor-pointer">
                <div className="aspect-[4/3] bg-gray-200 rounded-lg overflow-hidden mb-4">
                  <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                    <span className="text-gray-600">Before/After {item}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 text-center">Paint Correction & Ceramic Coating</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-black mb-4">
              Client Reviews
            </h2>
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-6 w-6 text-yellow-400 fill-current" />
                ))}
              </div>
              <span className="text-lg font-semibold text-gray-700">Average 4.9/5</span>
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Trusted by New Jersey&apos;s most discerning vehicle owners.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ReviewCard
              name="Michael R."
              vehicle="2022 Ferrari 488 GTB"
              rating={5}
              review="Exceptional work on my Ferrari. The paint correction brought back the original showroom finish, and the ceramic coating has made maintenance so much easier."
              avatar="/avatar-1.jpg"
              avatarAlt="Michael R. - Ferrari owner"
            />
            <ReviewCard
              name="Sarah L."
              vehicle="2021 Porsche 911 Turbo S"
              rating={5}
              review="JVR&apos;s attention to detail is unmatched. They treated my 911 like it was their own. The PPF installation was flawless and invisible."
              avatar="/avatar-2.jpg"
              avatarAlt="Sarah L. - Porsche owner"
            />
            <ReviewCard
              name="David K."
              vehicle="2023 Lamborghini Huracán"
              rating={5}
              review="Professional, knowledgeable, and incredibly thorough. The interior restoration work exceeded my expectations. Highly recommend for any exotic car owner."
              avatar="/avatar-3.jpg"
              avatarAlt="David K. - Lamborghini owner"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-brand-white mb-6">
                Craftsmanship & Standards
              </h2>
              <p className="text-lg text-gray-300 mb-6">
                At JVR Detailing, we believe every vehicle deserves concierge-level care. Our climate-controlled studio provides the perfect environment for precision work, while our premium chemistry and tools ensure results that exceed expectations.
              </p>
              <p className="text-lg text-gray-300 mb-6">
                We specialize in exotic, performance, and luxury vehicles, understanding that these aren&apos;t just cars—they&apos;re investments, passions, and statements of achievement.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-brand-red" />
                  <span className="text-gray-300">Full insurance coverage for peace of mind</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-brand-red" />
                  <span className="text-gray-300">Discretion guaranteed for private collections</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-brand-red" />
                  <span className="text-gray-300">NDA-friendly for high-profile clients</span>
                </div>
              </div>
            </div>
            <div className="aspect-[4/3] bg-gray-800 rounded-lg overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                <span className="text-gray-400">Studio Environment</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-black mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about our services and process.
            </p>
          </div>
          
          <Accordion
            items={[
              {
                id: "paint-correction-time",
                question: "How long does paint correction take?",
                answer: "Paint correction typically takes 1-3 days depending on the severity of defects and the level of correction required. Single-stage corrections can be completed in 1-2 days, while two-stage corrections may take 2-3 days."
              },
              {
                id: "coating-vs-ppf",
                question: "What's the difference between ceramic coating and PPF?",
                answer: "Ceramic coating provides chemical protection and enhances gloss, while PPF (Paint Protection Film) provides physical protection against rock chips and scratches. Many clients choose both for maximum protection."
              },
              {
                id: "mobile-services",
                question: "Do you offer mobile services?",
                answer: "We primarily work in our climate-controlled studio to ensure optimal conditions and results. However, we can discuss mobile options for certain services on a case-by-case basis."
              },
              {
                id: "vehicle-specialization",
                question: "What vehicles do you specialize in?",
                answer: "We specialize in exotic, performance, and luxury vehicles including Ferrari, Lamborghini, Porsche, McLaren, Bentley, Rolls-Royce, and high-end German and Italian sports cars."
              },
              {
                id: "warranty",
                question: "What warranty do you provide?",
                answer: "We provide comprehensive warranties on all ceramic coatings (3, 5, and 7-year options) and PPF installations. All work is fully insured and backed by our satisfaction guarantee."
              },
              {
                id: "maintenance",
                question: "How do I maintain my vehicle after service?",
                answer: "We provide detailed aftercare instructions and premium maintenance products. With proper care, your ceramic coating or PPF will provide years of protection and beauty."
              }
            ]}
          />
        </div>
      </section>

      {/* Service Areas */}
      <section id="service-areas" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-black mb-4">
              Service Areas
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We serve New Jersey&apos;s most prestigious communities by appointment.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-brand-black mb-6">Luxury-Dense Locations</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  'Short Hills', 'Alpine', 'Hoboken', 'Jersey City',
                  'Morristown', 'Princeton', 'Red Bank', 'Montclair',
                  'Summit', 'Ridgewood', 'Englewood', 'Tenafly'
                ].map((area) => (
                  <div key={area} className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-brand-red" />
                    <span className="text-gray-700">{area}</span>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-gray-600">
                We serve greater New Jersey by appointment. Contact us to discuss service in your area.
              </p>
            </div>
            <div className="aspect-[4/3] bg-gray-200 rounded-lg overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                <span className="text-gray-600">New Jersey Map</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="contact" className="py-20 bg-brand-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-white mb-4">
              Book Your Estimate
            </h2>
            <p className="text-xl text-gray-300">
              Ready to give your vehicle the care it deserves? Let&apos;s discuss your needs.
            </p>
          </div>
          
          <FormTabs />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-black-2 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold text-brand-white mb-4">JVR Detailing</h3>
              <p className="text-gray-400 mb-4">
                Precision car detailing for New Jersey&apos;s finest vehicles.
              </p>
              <div className="space-y-2">
                <p className="text-gray-400">
                  <a href="tel:+1555-JVR-DETAIL" className="hover:text-brand-red transition-colors">
                    (555) JVR-DETAIL
                  </a>
                </p>
                <p className="text-gray-400">
                  <a href="mailto:info@jvrdetailing.com" className="hover:text-brand-red transition-colors">
                    info@jvrdetailing.com
                  </a>
                </p>
                <p className="text-gray-400">New Jersey Studio</p>
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-brand-white mb-4">Quick Links</h4>
              <div className="space-y-2">
                {[
                  { name: 'Services', href: '#services' },
                  { name: 'Process', href: '#process' },
                  { name: 'Packages', href: '#packages' },
                  { name: 'Gallery', href: '#gallery' },
                  { name: 'Reviews', href: '#reviews' },
                  { name: 'About', href: '#about' },
                  { name: 'FAQ', href: '#faq' },
                  { name: 'Service Areas', href: '#service-areas' }
                ].map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block text-gray-400 hover:text-brand-red transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold text-brand-white mb-4">Hours</h4>
              <div className="space-y-2 text-gray-400">
                <p>Monday - Friday: 8:00 AM - 6:00 PM</p>
                <p>Saturday: 9:00 AM - 4:00 PM</p>
                <p>Sunday: By Appointment</p>
              </div>
              <div className="mt-6">
                <a
                  href="#"
                  className="text-sm text-gray-500 hover:text-brand-red transition-colors"
                >
                  Privacy Policy
                </a>
                <span className="text-gray-500 mx-2">•</span>
                <a
                  href="#"
                  className="text-sm text-gray-500 hover:text-brand-red transition-colors"
                >
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-500">
              © 2024 JVR Detailing. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <StickyMobileBar />
    </main>
  )
}