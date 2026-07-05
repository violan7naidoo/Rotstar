import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import FadeIn from '@/components/ui/FadeIn'
import AnimatedCounter from '@/components/ui/AnimatedCounter'
import { FiArrowRight, FiUsers, FiHeart, FiShield, FiAward, FiBookOpen, FiMusic } from 'react-icons/fi'
import { GiFamilyHouse } from 'react-icons/gi'
import { MdOutlineSportsSoccer } from 'react-icons/md'

export const metadata: Metadata = {
  title: 'ROTSTAR NPC | Changing Lives. Building Futures.',
}

const pillars = [
  {
    icon: MdOutlineSportsSoccer,
    title: 'Sports Development',
    desc: 'Structured sport builds discipline, teamwork and confidence — giving offenders something meaningful to train for and compete in, replacing idleness with purpose and achievement.',
    href: '/programmes',
  },
  {
    icon: FiBookOpen,
    title: 'Skills Development',
    desc: 'SETA-approved accredited training programmes leading to nationally recognised certificates — giving offenders practical skills to improve their employment opportunities after release.',
    href: '/programmes',
  },
  {
    icon: FiMusic,
    title: 'Recreation & Culture',
    desc: 'Traditional Zulu dancing, Isicathamiya and cultural expression give participants pride, identity and a sense of belonging — powerful alternatives to gang affiliation.',
    href: '/programmes',
  },
  {
    icon: GiFamilyHouse,
    title: 'Family & Community Reintegration',
    desc: 'Through family workshops, mentorship, employer partnerships and post-release support, ROTSTAR helps offenders successfully reintegrate into their families and communities.',
    href: '/programmes',
  },
]

const stats = [
  { value: 150, suffix: '+', label: 'Participants', icon: FiUsers },
  { value: 4, suffix: '', label: 'Core Programmes', icon: FiAward },
  { value: 90, suffix: '%', label: 'SA Repeat Offending Rate', icon: FiShield },
  { value: 1, suffix: '', label: 'Community at a Time', icon: FiHeart },
]

const values = [
  { label: 'Integrity' },
  { label: 'Respect' },
  { label: 'Accountability' },
  { label: 'Hope' },
  { label: 'Compassion' },
  { label: 'Community Partnership' },
  { label: 'Personal Growth' },
]

const factors = [
  'Gangsterism',
  'Drug Abuse',
  'Unemployment',
  'Limited Skills Training',
  'Poor Reintegration',
  'Lack of Positive Rehabilitation Programmes',
]

export default function HomePage() {
  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-1.jpg"
            alt="ROTSTAR rehabilitation programme"
            fill
            className="object-cover object-center"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-dcs-green-dark/60" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
        </div>

        <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-prison-orange/50 to-transparent hidden lg:block" />

        <div className="relative max-w-7xl mx-auto px-8 sm:px-12 lg:px-16 pt-40 pb-28">
          <div className="max-w-3xl">
            <FadeIn>
              <div className="inline-flex items-start gap-2 mb-8 px-4 py-2 rounded-full border border-prison-orange/30 bg-prison-orange/10 max-w-full">
                <span className="w-2 h-2 rounded-full bg-prison-orange shrink-0 mt-1.5" />
                <span className="font-heading font-bold text-xs sm:text-sm tracking-[0.15em] text-cream/90 uppercase">
                  <span className="text-prison-orange">R</span>ehabilitating{' '}
                  <span className="text-prison-orange">O</span>ffenders{' '}
                  <span className="text-prison-orange">T</span>hrough{' '}
                  <span className="text-prison-orange">S</span>ports,{' '}
                  <span className="text-prison-orange">T</span>raining{' '}
                  <span className="text-prison-orange">A</span>nd{' '}
                  <span className="text-prison-orange">R</span>ecreation
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="font-heading font-black text-5xl sm:text-6xl lg:text-7xl text-cream leading-[1.05] mb-4">
                Changing Lives.
                <br />
                <span className="text-prison-orange">Building</span>
                <br />
                <span className="text-dcs-gold">Futures.</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.15}>
              <p className="font-body text-lg sm:text-xl text-cream/80 leading-relaxed mb-4 max-w-2xl font-semibold">
                Rehabilitating Offenders through Sports, Training and Recreation
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="font-body text-base text-cream/65 leading-relaxed mb-10 max-w-2xl">
                Transforming Correctional Centres into positive learning environments where offenders are
                rehabilitated through structured Sports, Training and Recreation, equipped with accredited skills,
                and prepared for successful reintegration into society.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/get-involved"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-prison-orange hover:bg-prison-orange-light text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200 hover:shadow-[0_0_30px_rgba(212,90,0,0.5)]"
                >
                  Donate Now <FiArrowRight size={16} />
                </Link>
                <Link
                  href="/sponsorship"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-dcs-green hover:bg-dcs-green-light text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200 border border-dcs-green-light/40"
                >
                  Become a Sponsor <FiArrowRight size={16} />
                </Link>
                <Link
                  href="/sponsorship"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-dcs-gold/20 hover:bg-dcs-gold/30 border border-dcs-gold/40 text-dcs-gold font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200"
                >
                  Partner With Us <FiArrowRight size={16} />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border-2 border-cream/30 hover:border-cream/70 hover:bg-cream/5 text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200"
                >
                  Contact Us <FiArrowRight size={16} />
                </Link>
              </div>
            </FadeIn>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-cream/40" />
        </div>
      </section>

      {/* ─── WELCOME TO ROTSTAR ───────────────────────────────────────────── */}
      <section className="py-28 px-8 sm:px-12 bg-dcs-green">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <FadeIn direction="right">
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
              <Image
                src="/images/rotstar.jpeg"
                alt="ROTSTAR NPC"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <div className="inline-block px-4 py-2 bg-prison-orange/90 rounded-md">
                  <span className="font-heading font-bold text-cream text-xs tracking-wider uppercase">
                    Changing Lives. Building Futures.
                  </span>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <span className="text-dcs-gold font-heading font-bold text-sm tracking-[0.3em] uppercase">Welcome to ROTSTAR</span>
            <h2 className="font-heading font-black text-4xl text-cream mt-4 mb-8">
              A Second Chance for Every Offender
            </h2>
            <p className="font-body text-cream/80 leading-relaxed mb-6">
              ROTSTAR NPC is a registered South African Non-Profit Company committed to rehabilitating
              offenders through Sports, Training and Recreation.
            </p>
            <p className="font-body text-cream/80 leading-relaxed mb-6">
              Our mission is to transform Correctional Centres into positive learning environments where
              rehabilitation replaces idleness with opportunity, discipline, hope and personal development.
            </p>
            <p className="font-body text-cream/80 leading-relaxed mb-10">
              We believe <strong className="text-dcs-gold">every offender deserves a second chance</strong> when
              given the right support, accredited training and positive opportunities.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-3 px-8 py-4 bg-prison-orange hover:bg-prison-orange-light text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200 hover:shadow-[0_0_30px_rgba(212,90,0,0.5)]"
            >
              Our Story <FiArrowRight size={16} />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* ─── WHY ROTSTAR MATTERS ──────────────────────────────────────────── */}
      <section className="py-28 px-8 sm:px-12 bg-charcoal">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <FadeIn direction="right">
            <span className="text-prison-orange font-heading font-bold text-sm tracking-[0.3em] uppercase">The Reality</span>
            <h2 className="font-heading font-black text-4xl text-cream mt-4 mb-8">
              Why ROTSTAR Matters
            </h2>
            <p className="font-body text-cream/70 leading-relaxed mb-6">
              South Africa continues to experience one of the highest recidivism (repeat offending) rates in
              the world. While studies report varying figures, estimates suggest that between{' '}
              <strong className="text-cream">55% and 90%</strong> of released offenders reoffend, many within
              the first year after release.
            </p>
            <p className="font-body text-cream/70 leading-relaxed mb-8">
              ROTSTAR was created to address these challenges by using Sports, Training and Recreation to
              change behaviour, develop discipline, improve employability and restore hope.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-3 px-8 py-4 bg-dcs-green hover:bg-dcs-green-light text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200 border border-dcs-green-light/40"
            >
              Learn More <FiArrowRight size={16} />
            </Link>
          </FadeIn>

          <FadeIn direction="left">
            <div className="p-10 rounded-2xl bg-charcoal-mid border border-dcs-green/20">
              <p className="font-heading font-bold text-cream/50 text-xs tracking-[0.3em] uppercase mb-6">Contributing Factors</p>
              <div className="space-y-3">
                {factors.map((factor) => (
                  <div key={factor} className="flex items-center gap-4 p-4 rounded-xl bg-charcoal/60 border border-dcs-green/15">
                    <div className="w-2.5 h-2.5 rounded-full bg-prison-orange shrink-0" />
                    <span className="font-heading font-bold text-cream text-base">{factor}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ─── FOUR PILLARS ─────────────────────────────────────────────────── */}
      <section className="py-28 px-8 sm:px-12 bg-charcoal-mid">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="flex flex-col items-center text-center mb-20">
              <span className="text-prison-orange font-heading font-bold text-sm tracking-[0.3em] uppercase">Our Approach</span>
              <h2 className="font-heading font-black text-4xl sm:text-5xl text-cream mt-5">
                Our Four Pillars
              </h2>
              <p className="mt-6 font-body text-cream/60 max-w-2xl text-lg leading-relaxed text-center">
                We fight gangsterism, narcotics and despair with something more powerful — purpose, structure and belonging.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon
              return (
                <FadeIn key={pillar.title} delay={i * 0.1}>
                  <div className="group relative p-10 rounded-2xl bg-charcoal border border-dcs-green/20 hover:border-prison-orange/40 transition-all duration-300 hover:shadow-[0_8px_40px_rgba(0,0,0,0.4)] h-full flex flex-col">
                    <div className="w-14 h-14 rounded-2xl bg-dcs-green/20 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="text-prison-orange" size={28} />
                    </div>
                    <h3 className="font-heading font-bold text-lg text-cream mb-4">{pillar.title}</h3>
                    <p className="font-body text-cream/60 leading-relaxed flex-1 text-sm">{pillar.desc}</p>
                    <Link
                      href={pillar.href}
                      className="mt-8 inline-flex items-center gap-2 text-prison-orange font-heading font-bold text-sm hover:gap-3 transition-all duration-200"
                    >
                      Learn More <FiArrowRight />
                    </Link>
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-prison-orange/0 via-prison-orange/60 to-prison-orange/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-2xl" />
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── STATS BANNER ─────────────────────────────────────────────────── */}
      <section className="py-24 px-8 sm:px-12 bg-charcoal border-y border-dcs-green/20">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <FadeIn key={stat.label} delay={i * 0.1} className="text-center">
                <div className="flex justify-center mb-6">
                  <Icon className="text-dcs-gold" size={36} />
                </div>
                <div className="font-heading font-black text-5xl sm:text-6xl text-cream">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-4 font-body text-sm text-cream/50 tracking-wide">{stat.label}</p>
              </FadeIn>
            )
          })}
        </div>
      </section>

      {/* ─── PROGRAMMES PREVIEW ───────────────────────────────────────────── */}
      <section className="py-28 px-8 sm:px-12 bg-dcs-green-dark">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20">
              <div>
                <span className="text-dcs-gold font-heading font-bold text-sm tracking-[0.3em] uppercase">Programmes</span>
                <h2 className="font-heading font-black text-4xl sm:text-5xl text-cream mt-4">
                  What We Do Inside
                </h2>
              </div>
              <Link
                href="/programmes"
                className="inline-flex items-center gap-2 text-dcs-gold font-heading font-bold hover:gap-4 transition-all duration-200 shrink-0"
              >
                View All Programmes <FiArrowRight />
              </Link>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              {
                img: '/images/sport-2.jpg',
                tag: 'Active',
                title: 'Soccer, Netball & Volleyball',
                desc: 'Organised sports teams and leagues inside correctional facilities. We seek sponsors for equipment, team kits and competition hosting.',
              },
              {
                img: '/images/training-1.jpg',
                tag: 'Accredited',
                title: 'SETA-Approved Skills Training',
                desc: 'Carpentry, plumbing, welding, electrical, computer literacy and more — nationally recognised certificates giving offenders real employment prospects.',
              },
              {
                img: '/images/rotstar2.jpeg',
                tag: 'Cultural',
                title: 'Traditional Zulu Dancing & Isicathamiya',
                desc: 'Cultural expression gives participants pride, identity and belonging — replacing destructive gang identity with heritage and achievement.',
              },
            ].map((prog, i) => (
              <FadeIn key={prog.title} delay={i * 0.12}>
                <div className="group rounded-xl overflow-hidden bg-charcoal-mid border border-dcs-green/20 hover:border-dcs-gold/30 transition-all duration-300 h-full flex flex-col">
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={prog.img}
                      alt={prog.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 bg-prison-orange text-cream font-heading font-bold text-xs rounded-full tracking-wide">
                        {prog.tag}
                      </span>
                    </div>
                  </div>
                  <div className="p-10 flex flex-col flex-1">
                    <h3 className="font-heading font-bold text-xl text-cream mb-5">{prog.title}</h3>
                    <p className="font-body text-cream/60 leading-relaxed flex-1">{prog.desc}</p>
                    <Link
                      href="/programmes"
                      className="mt-9 inline-flex items-center gap-2 text-dcs-gold font-heading font-bold text-sm hover:gap-3 transition-all duration-200"
                    >
                      Learn More <FiArrowRight />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ─── VALUES ───────────────────────────────────────────────────────── */}
      <section className="py-24 px-8 sm:px-12 bg-charcoal border-y border-dcs-green/20">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <p className="text-center font-body text-cream/40 text-xs tracking-[0.4em] uppercase mb-10">Our Values</p>
          </FadeIn>
          <FadeIn>
            <div className="flex flex-wrap justify-center gap-5">
              {values.map((v) => (
                <span
                  key={v.label}
                  className="px-7 py-3.5 rounded-full border border-dcs-green/30 bg-dcs-green/10 font-heading font-bold text-sm text-cream/70 hover:border-dcs-gold/50 hover:text-dcs-gold transition-all duration-200 cursor-default"
                >
                  {v.label}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ─── FINAL CTA ────────────────────────────────────────────────────── */}
      <section className="relative py-40 px-8 sm:px-12 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/community-2.jpg" alt="ROTSTAR community" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/80 to-dcs-green-dark/70" />
        </div>
        <div className="relative max-w-4xl mx-auto flex flex-col items-center text-center">
          <FadeIn>
            <span className="text-prison-orange font-heading font-bold text-sm tracking-[0.3em] uppercase">Make a Difference</span>
            <h2 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-cream mt-4 mb-6">
              Together We Can Transform Lives
            </h2>
            <p className="font-body text-cream/70 text-lg leading-relaxed mb-4 max-w-2xl">
              Every contribution helps keep offenders away from gangsterism and narcotics.
            </p>
            <p className="font-body text-cream/60 text-base leading-relaxed mb-10 max-w-2xl">
              Together we can transform Correctional Centres into positive learning environments where offenders
              are rehabilitated through Sports, Training and Recreation, equipped with accredited skills, and
              empowered to become productive, responsible and law-abiding members of society.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/get-involved"
                className="px-8 py-4 bg-prison-orange hover:bg-prison-orange-light text-cream font-heading font-bold text-lg rounded-md transition-all duration-200 hover:shadow-[0_0_40px_rgba(212,90,0,0.5)]"
              >
                Donate Now
              </Link>
              <Link
                href="/sponsorship"
                className="px-8 py-4 bg-dcs-green hover:bg-dcs-green-light text-cream font-heading font-bold text-lg rounded-md transition-all duration-200 border border-dcs-green-light/40"
              >
                Become a Partner
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-transparent border-2 border-cream/30 hover:border-cream/70 hover:bg-cream/5 text-cream font-heading font-bold text-lg rounded-md transition-all duration-200"
              >
                Contact Us
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
