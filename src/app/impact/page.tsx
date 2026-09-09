import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import FadeIn from '@/components/ui/FadeIn'
import ConceptImage from '@/components/ui/ConceptImage'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { FiArrowRight } from 'react-icons/fi'

export const metadata: Metadata = {
  title: 'Our Impact',
  description: 'Measuring ROTSTAR\'s rehabilitation outcomes, how sport, training and recreation are reducing repeat offending and transforming lives in South Africa.',
}

const stats = [
  { value: 150, suffix: '+', label: 'Programme Participants', desc: 'Individuals reached through our sports and training initiatives' },
  { value: 3, suffix: '', label: 'Core Programmes', desc: 'Sport, skills development and family reintegration' },
  { value: 5, suffix: '', label: 'Upcoming Events Planned', desc: 'Soccer leagues, dance competitions and Family Days' },
  { value: 150, suffix: '+', label: 'Offenders Directly Impacted', desc: 'Lives being changed through structured rehabilitation' },
]

const impactModel = [
  { step: '01', title: 'Sport Replaces Gangs', desc: 'Structured sport gives offenders identity, belonging and purpose, without the gang.' },
  { step: '02', title: 'Training Builds Skills', desc: 'Vocational and life skills open legitimate employment pathways after release.' },
  { step: '03', title: 'Recovery Breaks Addiction', desc: 'Substance abuse support removes the cycle that drives most repeat offending.' },
  { step: '04', title: 'Families Are Restored', desc: 'Reconnected parents and families create the strongest barrier against return to crime.' },
  { step: '05', title: 'Communities Become Safer', desc: 'Each successful reintegration makes the entire community safer and more stable.' },
]

export default function ImpactPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative px-8 sm:px-12 min-h-[55vh] flex items-center overflow-hidden"
        style={{ paddingTop: '10rem', paddingBottom: '7rem' }}
      >
        <div className="absolute inset-0">
          <Image src="/images/backround-slider-image.png" alt="ROTSTAR impact" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/85 to-dcs-green-dark/60" />
        </div>
        <div className="relative max-w-7xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-12 bg-prison-orange" />
              <span className="text-prison-orange font-heading font-bold text-sm tracking-[0.3em] uppercase">Measuring Change</span>
            </div>
            <h1 className="font-heading font-black text-5xl sm:text-6xl text-cream mb-5">
              Our <span className="text-dcs-gold">Impact</span>
            </h1>
            <p className="font-body text-cream/70 text-xl max-w-2xl leading-relaxed">
              Every session, every match, every skill learned, each one reduces the probability that an offender returns to crime. This is how we measure success.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Stats */}
      <section
        className="px-8 sm:px-12 bg-charcoal-mid border-y border-dcs-green/20"
        style={{ paddingTop: '7rem', paddingBottom: '7rem' }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.1}>
              <div className="text-center p-8 rounded-xl bg-charcoal/50 border border-dcs-green/15">
                <div className="font-heading font-black text-5xl sm:text-6xl text-cream mb-2">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="font-heading font-bold text-prison-orange text-sm mb-2">{stat.label}</p>
                <p className="font-body text-cream/50 text-xs leading-relaxed">{stat.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* The Challenge */}
      <section
        className="px-8 sm:px-12 bg-charcoal"
        style={{ paddingTop: '11rem', paddingBottom: '11rem' }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <FadeIn direction="right">
            <span className="text-prison-orange font-heading font-bold text-sm tracking-[0.3em] uppercase">The Problem</span>
            <h2 className="font-heading font-black text-4xl text-cream mt-5 mb-6">South Africa&apos;s Repeat Offending Crisis</h2>
            <p className="font-body text-cream/70 leading-relaxed mb-7">
              South Africa continues to experience one of the highest repeat offending rates in the world, with
              studies placing it <strong className="text-cream">between 55% and 90%</strong>. Without practical
              skills, structured support and positive community ties, many released offenders return to crime
              within years, or months.
            </p>
            <p className="font-body text-cream/70 leading-relaxed mb-7">
              The cost is enormous, to taxpayers, to correctional services, to communities, and most painfully, to the families caught in the cycle. Children grow up without a parent. Partners endure repeated loss. Communities remain unsafe.
            </p>
            <p className="font-body text-cream/70 leading-relaxed mb-6">
              <strong className="text-cream">ROTSTAR is part of the solution.</strong> By addressing the root causes (idleness, gang belonging, addiction, hopelessness), we give offenders a genuine reason to choose a different path.
            </p>
            <div className="p-7 rounded-xl bg-prison-orange/10 border border-prison-orange/25">
              <p className="font-heading font-bold text-prison-orange text-lg">Our Formula</p>
              <p className="font-body text-cream/70 mt-2">
                Sport + Skills + Recovery + Family = <span className="text-cream font-semibold">Reduced Repeat Offending</span>
              </p>
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image src="/images/training-2.jpg" alt="ROTSTAR impact" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent" />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Impact Model */}
      <section
        className="px-8 sm:px-12 bg-dcs-green-dark"
        style={{ paddingTop: '11rem', paddingBottom: '11rem' }}
      >
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-24">
              <span className="text-dcs-gold font-heading font-bold text-sm tracking-[0.3em] uppercase">How Change Happens</span>
              <h2 className="font-heading font-black text-4xl sm:text-5xl text-cream mt-5">Our Impact Model</h2>
              <p className="mt-4 font-body text-cream/60 max-w-2xl mx-auto">
                Each step builds on the last. Together they create lasting, measurable transformation, for the individual, the family, and the community.
              </p>
            </div>
          </FadeIn>

          <div className="relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute left-1/2 top-12 bottom-12 w-px bg-gradient-to-b from-prison-orange/0 via-prison-orange/30 to-prison-orange/0 -translate-x-1/2" />

            <div className="space-y-6">
              {impactModel.map((item, i) => (
                <FadeIn key={item.step} delay={i * 0.1}>
                  <div className={`flex items-center gap-8 ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                    <div className={`flex-1 ${i % 2 !== 0 ? 'lg:text-right' : ''} hidden lg:block`} />

                    <div className="flex-none w-16 h-16 rounded-full bg-prison-orange flex items-center justify-center font-heading font-black text-cream text-xl shrink-0 relative z-10 shadow-[0_0_20px_rgba(212,90,0,0.4)]">
                      {item.step}
                    </div>

                    <div className={`flex-1 p-8 rounded-xl bg-charcoal/50 border border-dcs-green/20 hover:border-dcs-gold/30 transition-all duration-300 ${i % 2 !== 0 ? 'lg:text-right' : ''}`}>
                      <h3 className="font-heading font-bold text-xl text-cream mb-4">{item.title}</h3>
                      <p className="font-body text-cream/65 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Photo gallery */}
      <section
        className="px-8 sm:px-12 bg-charcoal"
        style={{ paddingTop: '9rem', paddingBottom: '9rem' }}
      >
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <h2 className="font-heading font-black text-3xl text-cream mb-4 text-center">Our Vision in Pictures</h2>
            <p className="font-body text-cream/55 text-sm text-center max-w-2xl mx-auto mb-8 leading-relaxed">
              The images below are AI-generated concept illustrations of what ROTSTAR programmes will look like inside
              correctional centres. They do not show actual events, participants or sponsors.
            </p>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              '/images/sport-1.jpg',
              '/images/hero-1.jpg',
              '/images/sports2.jpeg',
              '/images/community-1.jpg',
              '/images/Zulu-dance2.jpeg',
              '/images/hero-2.jpg',
            ].map((img, i) => (
              <FadeIn key={img} delay={i * 0.07}>
                <div className="relative aspect-square rounded-xl overflow-hidden group">
                  <ConceptImage src={img} alt="ROTSTAR programmes as we envision them" className="object-cover group-hover:scale-105 transition-transform duration-500" variant="compact" />
                  <div className="absolute inset-0 bg-dcs-green/10 group-hover:bg-transparent transition-all duration-300" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="px-8 sm:px-12 bg-charcoal-mid text-center border-t border-dcs-green/20"
        style={{ paddingTop: '10rem', paddingBottom: '10rem' }}
      >
        <FadeIn>
          <h2 className="font-heading font-black text-4xl text-cream mb-4">Amplify Our Impact</h2>
          <p className="font-body text-cream/70 mb-8 max-w-xl mx-auto">
            Every rand donated, every sponsorship secured, every volunteer hour given amplifies what we can achieve. Be part of the change.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/sponsorship" className="inline-flex items-center gap-3 px-8 py-4 bg-prison-orange hover:bg-prison-orange-light text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200 hover:shadow-[0_0_30px_rgba(212,90,0,0.5)]">
              Sponsor a Programme
            </Link>
            <Link href="/get-involved" className="inline-flex items-center gap-3 px-8 py-4 bg-dcs-green hover:bg-dcs-green-light text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200 border border-dcs-green-light/40">
              Get Involved
            </Link>
          </div>
        </FadeIn>
      </section>
    </>
  )
}
