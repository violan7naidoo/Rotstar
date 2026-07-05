import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import FadeIn from '@/components/ui/FadeIn'
import { FiArrowRight } from 'react-icons/fi'

export const metadata: Metadata = {
  title: 'About ROTSTAR NPC',
  description: 'Learn about ROTSTAR NPC — our story, mission, vision and commitment to rehabilitating offenders through Sports, Training and Recreation in South Africa.',
}

const values = [
  { label: 'Integrity', desc: 'We operate with honesty and transparency in everything we do.' },
  { label: 'Respect', desc: 'Every individual deserves dignity regardless of their past.' },
  { label: 'Accountability', desc: 'We take responsibility for our actions and our outcomes.' },
  { label: 'Hope', desc: 'We believe every story can be rewritten — no one is beyond change.' },
  { label: 'Compassion', desc: 'We approach our work with empathy, patience and genuine care.' },
  { label: 'Community Partnership', desc: 'Change happens when communities, families and institutions work together.' },
  { label: 'Personal Growth', desc: 'We invest in the full development of every participant.' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative px-8 sm:px-12 min-h-[55vh] flex items-center overflow-hidden"
        style={{ paddingTop: '10rem', paddingBottom: '7rem' }}
      >
        <div className="absolute inset-0">
          <Image src="/images/training-2.jpg" alt="About ROTSTAR" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/80 to-dcs-green-dark/50" />
        </div>
        <div className="relative max-w-7xl mx-auto px-0">
          <FadeIn>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-12 bg-prison-orange" />
              <span className="text-prison-orange font-heading font-bold text-sm tracking-[0.3em] uppercase">About Us</span>
            </div>
            <h1 className="font-heading font-black text-5xl sm:text-6xl text-cream mb-5">
              About <span className="text-prison-orange">ROTSTAR</span> NPC
            </h1>
            <p className="font-body text-cream/70 text-xl max-w-2xl leading-relaxed">
              A registered South African Non-Profit Company committed to rehabilitating offenders through Sports,
              Training and Recreation — because every individual deserves an opportunity to rebuild their life.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-28 px-8 sm:px-12 bg-charcoal">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <FadeIn direction="right">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image src="/images/rotstar.jpeg" alt="ROTSTAR story" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl bg-charcoal/80 backdrop-blur-sm border border-dcs-green/30">
                <p className="font-heading font-black text-cream text-sm">NPC Reg: 2026/499219/08</p>
                <p className="font-body text-cream/50 text-xs mt-1">NPO Registration in Progress</p>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <span className="text-prison-orange font-heading font-bold text-sm tracking-[0.3em] uppercase">Our Story</span>
            <h2 className="font-heading font-black text-4xl text-cream mt-4 mb-8">
              Born From Within the System
            </h2>
            <p className="font-body text-cream/70 leading-relaxed mb-6">
              ROTSTAR NPC was established by an offender who spent <strong className="text-cream">13 years
              incarcerated</strong> in a Correctional Centre. During that time, he became involved in gang
              activities, abused drugs daily and witnessed first-hand how gangsterism, violence and hopelessness
              trapped offenders in a cycle of repeat offending.
            </p>
            <p className="font-body text-cream/70 leading-relaxed mb-6">
              Determined to change his own life, he began creating positive group activities that encouraged
              teamwork, discipline and hope while steering offenders away from negative influences. These
              experiences inspired the creation of ROTSTAR NPC.
            </p>
            <p className="font-body text-cream/70 leading-relaxed mb-10">
              Today, ROTSTAR is dedicated to rehabilitating offenders through Sports, Training and Recreation
              while helping transform Correctional Centres into{' '}
              <strong className="text-cream">positive learning environments</strong>.
            </p>
            <Link
              href="/programmes"
              className="inline-flex items-center gap-3 px-8 py-4 bg-prison-orange hover:bg-prison-orange-light text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200 hover:shadow-[0_0_30px_rgba(212,90,0,0.5)]"
            >
              See Our Programmes <FiArrowRight size={16} />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* What ROTSTAR Does */}
      <section className="py-28 px-8 sm:px-12 bg-charcoal-mid">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <FadeIn direction="right">
            <span className="text-dcs-gold font-heading font-bold text-sm tracking-[0.3em] uppercase">Our Approach</span>
            <h2 className="font-heading font-black text-4xl text-cream mt-4 mb-8">
              Rehabilitation Through Action
            </h2>
            <p className="font-body text-cream/70 leading-relaxed mb-6">
              Our Sports and Recreational Activities are designed to keep offenders physically active, mentally
              relaxed, positively engaged and focused on changing their situations. These structured programmes
              reduce idleness, discourage gangsterism and substance abuse, improve emotional well-being and
              encourage positive decision-making.
            </p>
            <p className="font-body text-cream/70 leading-relaxed mb-6">
              ROTSTAR also provides access to <strong className="text-cream">SETA-approved accredited training
              programmes</strong> leading to nationally recognised certificates, giving offenders practical skills
              to improve their employment opportunities after release.
            </p>
            <p className="font-body text-cream/70 leading-relaxed">
              We further recognise that successful rehabilitation extends beyond the Correctional Centre. Through
              partnerships with families, communities, employers, government departments, accredited training
              providers and sponsors, ROTSTAR supports offenders as they reintegrate into society and build
              productive, law-abiding lives.
            </p>
          </FadeIn>

          <FadeIn direction="left">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image src="/images/rotstar2.jpeg" alt="ROTSTAR programmes" fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 to-transparent" />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-28 px-8 sm:px-12 bg-dcs-green-dark">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-20">
              <span className="text-dcs-gold font-heading font-bold text-sm tracking-[0.3em] uppercase">Direction & Purpose</span>
              <h2 className="font-heading font-black text-4xl sm:text-5xl text-cream mt-5">
                Mission & Vision
              </h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
            <FadeIn delay={0.1}>
              <div className="p-12 rounded-xl bg-charcoal/50 border border-dcs-green/20 hover:border-dcs-gold/30 transition-all duration-300 h-full">
                <div className="text-4xl mb-7">🎯</div>
                <span className="text-prison-orange font-heading font-bold text-xs tracking-[0.25em] uppercase">Our Mission</span>
                <p className="font-body text-cream/80 leading-relaxed mt-6 text-lg">
                  To rehabilitate offenders through Sports, Training and Recreation while preparing them for
                  successful reintegration into society.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="p-12 rounded-xl bg-charcoal/50 border border-dcs-green/20 hover:border-dcs-gold/30 transition-all duration-300 h-full">
                <div className="text-4xl mb-7">🌟</div>
                <span className="text-prison-orange font-heading font-bold text-xs tracking-[0.25em] uppercase">Our Vision</span>
                <p className="font-body text-cream/80 leading-relaxed mt-6 text-lg">
                  To become South Africa&apos;s leading offender rehabilitation organisation.
                </p>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.3}>
            <div className="p-10 rounded-2xl bg-dcs-green/20 border border-dcs-green/40 text-center">
              <p className="font-heading font-black text-3xl text-cream">
                &ldquo;Every story can be rewritten. <span className="text-dcs-gold">Change is possible.</span>&rdquo;
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Values */}
      <section className="py-28 px-8 sm:px-12 bg-charcoal">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-20">
              <span className="text-prison-orange font-heading font-bold text-sm tracking-[0.3em] uppercase">What Drives Us</span>
              <h2 className="font-heading font-black text-4xl sm:text-5xl text-cream mt-5">Our Values</h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <FadeIn key={v.label} delay={i * 0.08}>
                <div className="p-10 rounded-xl bg-charcoal-mid border border-dcs-green/20 hover:border-prison-orange/30 transition-all duration-300 group">
                  <div className="w-8 h-0.5 bg-prison-orange mb-6 group-hover:w-14 transition-all duration-300" />
                  <h3 className="font-heading font-black text-cream text-lg mb-4">{v.label}</h3>
                  <p className="font-body text-cream/55 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Image collage */}
      <section className="py-16 px-8 sm:px-12 bg-charcoal-mid">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['/images/hero-2.jpg', '/images/community-1.jpg', '/images/training-1.jpg', '/images/event-1.jpg'].map((img, i) => (
              <FadeIn key={img} delay={i * 0.08}>
                <div className="relative aspect-square rounded-xl overflow-hidden">
                  <Image src={img} alt="ROTSTAR programme" fill className="object-cover hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-dcs-green/10 hover:bg-transparent transition-all duration-300" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 px-8 sm:px-12 bg-dcs-green text-center">
        <FadeIn>
          <h2 className="font-heading font-black text-4xl text-cream mb-6">Join Our Mission</h2>
          <p className="font-body text-cream/70 mb-10 max-w-xl mx-auto">
            Partner with ROTSTAR NPC today and become part of lasting, measurable change in South Africa.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/get-involved" className="inline-flex items-center gap-3 px-8 py-4 bg-prison-orange hover:bg-prison-orange-light text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200 hover:shadow-[0_0_30px_rgba(212,90,0,0.5)]">
              Donate Now <FiArrowRight size={16} />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border-2 border-cream/30 hover:border-cream/70 hover:bg-cream/5 text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200">
              Contact Us <FiArrowRight size={16} />
            </Link>
          </div>
        </FadeIn>
      </section>
    </>
  )
}
