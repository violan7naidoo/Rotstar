import type { Metadata } from 'next'
import Link from 'next/link'
import FadeIn from '@/components/ui/FadeIn'
import ConceptImage from '@/components/ui/ConceptImage'
import { FiArrowRight, FiHeart, FiUsers, FiBriefcase, FiCreditCard } from 'react-icons/fi'

const bankDetails = [
  { label: 'Bank', value: 'First National Bank (FNB)' },
  { label: 'Account Name', value: 'ROTSTAR NPC' },
  { label: 'Account Type', value: 'Gold Business Account' },
  { label: 'Account Number', value: '63216244094' },
  { label: 'Branch Code', value: '250655' },
]

export const metadata: Metadata = {
  title: 'Get Involved',
  description: 'Support ROTSTAR NPC through donations, volunteering or corporate partnerships. Help rehabilitate offenders through sport, training and recreation.',
}

const volunteerRoles = [
  { icon: '⚽', title: 'Sports Coaching', desc: 'Coach soccer, athletics or other sports inside correctional facilities.' },
  { icon: '🎓', title: 'Mentorship', desc: 'Share your life experience and guide offenders toward positive futures.' },
  { icon: '💻', title: 'Computer Training', desc: 'Teach basic computer literacy and digital skills.' },
  { icon: '🎭', title: 'Arts & Culture', desc: 'Lead dance, music or performing arts workshops.' },
  { icon: '📋', title: 'Administration', desc: 'Support our office and programme management with administrative skills.' },
  { icon: '🤝', title: 'Community Outreach', desc: 'Help us build partnerships with businesses, churches and community organisations.' },
  { icon: '💰', title: 'Fundraising', desc: 'Use your networks to help us secure funding and sponsorships.' },
  { icon: '⚖️', title: 'Counselling Support', desc: 'Provide professional emotional or legal support to participants.' },
]

const donationImpact = [
  { amount: 'R100', impact: 'Buys sports equipment for one participant for a month' },
  { amount: 'R500', impact: 'Funds one participant\'s vocational training materials' },
  { amount: 'R1,000', impact: 'Sponsors one offender through a full skills course' },
  { amount: 'R5,000', impact: 'Sponsors a team kit for our soccer league' },
  { amount: 'R10,000', impact: 'Funds a Family Day event connecting parents with children' },
  { amount: 'R40,000', impact: 'Sponsors our full Zulu Dance Competition' },
]

export default function GetInvolvedPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative px-8 sm:px-12 min-h-[55vh] flex items-center overflow-hidden"
        style={{ paddingTop: '10rem', paddingBottom: '7rem' }}
      >
        <div className="absolute inset-0">
          <ConceptImage src="/images/community-1.jpg" alt="Get involved with ROTSTAR" className="object-cover" variant="caption" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/85 to-dcs-green-dark/60" />
        </div>
        <div className="relative max-w-7xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-12 bg-prison-orange" />
              <span className="text-prison-orange font-heading font-bold text-sm tracking-[0.3em] uppercase">Take Action</span>
            </div>
            <h1 className="font-heading font-black text-5xl sm:text-6xl text-cream mb-5">
              Help Restore <span className="text-dcs-gold">Lives</span>
            </h1>
            <p className="font-body text-cream/70 text-xl max-w-2xl leading-relaxed">
              There are many ways to support ROTSTAR NPC. Every contribution, financial, professional or personal, helps transform lives and build safer communities.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Three Ways */}
      <section
        className="px-8 sm:px-12 bg-charcoal"
        style={{ paddingTop: '11rem', paddingBottom: '11rem' }}
      >
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-24">
              <span className="text-prison-orange font-heading font-bold text-sm tracking-[0.3em] uppercase">Three Ways to Help</span>
              <h2 className="font-heading font-black text-4xl sm:text-5xl text-cream mt-5">How You Can Contribute</h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: FiHeart,
                title: 'Donate',
                color: 'prison-orange',
                desc: 'Financial contributions help us deliver rehabilitation programmes, purchase sporting equipment, fund educational resources and host family reconnection events.',
                cta: 'Donate Now',
                href: '/contact',
              },
              {
                icon: FiUsers,
                title: 'Volunteer',
                color: 'dcs-gold',
                desc: 'Share your time, skills and passion. Whether you coach sport, teach computer skills, offer mentorship or help with administration, your hours make a real difference inside.',
                cta: 'Volunteer With Us',
                href: '/contact',
              },
              {
                icon: FiBriefcase,
                title: 'Corporate Partner',
                color: 'dcs-green-light',
                desc: 'Businesses can support our mission through sponsorships, event partnerships, employee volunteering days and collaborative community projects, with Section 18A tax benefits.',
                cta: 'View Packages',
                href: '/sponsorship',
              },
            ].map((way, i) => {
              const Icon = way.icon
              return (
                <FadeIn key={way.title} delay={i * 0.1}>
                  <div className="group p-10 rounded-xl bg-charcoal-mid border border-dcs-green/20 hover:border-prison-orange/30 transition-all duration-300 h-full flex flex-col">
                    <div className="w-16 h-16 rounded-2xl bg-dcs-green/15 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="text-prison-orange" size={30} />
                    </div>
                    <h3 className="font-heading font-black text-2xl text-cream mb-4">{way.title}</h3>
                    <p className="font-body text-cream/65 leading-relaxed flex-1">{way.desc}</p>
                    <Link
                      href={way.href}
                      className="mt-7 inline-flex items-center gap-3 px-6 py-3 bg-prison-orange hover:bg-prison-orange-light text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200 hover:shadow-[0_0_30px_rgba(212,90,0,0.5)]"
                    >
                      {way.cta} <FiArrowRight size={16} />
                    </Link>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* Donation Impact */}
      <section
        className="px-8 sm:px-12 bg-dcs-green-dark"
        style={{ paddingTop: '11rem', paddingBottom: '11rem' }}
      >
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-24">
              <span className="text-dcs-gold font-heading font-bold text-sm tracking-[0.3em] uppercase">Your Donation At Work</span>
              <h2 className="font-heading font-black text-4xl sm:text-5xl text-cream mt-5">What Your Money Does</h2>
              <p className="mt-4 font-body text-cream/60 max-w-xl mx-auto">Every rand you give has a direct, tangible impact inside correctional facilities.</p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {donationImpact.map((item, i) => (
              <FadeIn key={item.amount} delay={i * 0.08}>
                <div className="flex items-center gap-5 p-7 rounded-xl bg-charcoal/40 border border-dcs-green/20 hover:border-dcs-gold/30 transition-all duration-300 group">
                  <div className="shrink-0 w-20 h-14 rounded-lg bg-prison-orange/90 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <span className="font-heading font-black text-cream text-lg">{item.amount}</span>
                  </div>
                  <p className="font-body text-sm text-cream/70 leading-snug">{item.impact}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.4}>
            <div className="mt-16 p-10 rounded-2xl bg-charcoal/50 border border-dcs-green/20">
              <div className="flex items-center gap-3 mb-7 justify-center">
                <FiCreditCard className="text-prison-orange" size={22} />
                <h3 className="font-heading font-black text-2xl text-cream text-center">Donate via EFT / Bank Transfer</h3>
              </div>
              <div className="max-w-md mx-auto grid grid-cols-1 gap-3 mb-8">
                {bankDetails.map((detail) => (
                  <div
                    key={detail.label}
                    className="flex items-center justify-between gap-4 px-5 py-3.5 rounded-lg bg-charcoal/60 border border-dcs-green/15"
                  >
                    <span className="font-heading font-bold text-xs text-cream/40 tracking-widest uppercase">{detail.label}</span>
                    <span className="font-body text-cream text-sm font-semibold">{detail.value}</span>
                  </div>
                ))}
              </div>
              <p className="font-body text-cream/60 text-center mb-7">
                Please use your name or organisation as the payment reference, and email proof of payment to{' '}
                <a href="mailto:donations@rotstar.org" className="text-prison-orange hover:text-prison-orange-light transition-colors duration-200">donations@rotstar.org</a>{' '}
                for a Section 18A tax certificate.
              </p>
              <div className="text-center">
                <Link href="/contact" className="inline-flex items-center gap-3 px-6 py-3 bg-prison-orange hover:bg-prison-orange-light text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200 hover:shadow-[0_0_30px_rgba(212,90,0,0.5)]">
                  Contact Us <FiArrowRight size={16} />
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Volunteer Roles */}
      <section
        className="px-8 sm:px-12 bg-charcoal"
        style={{ paddingTop: '11rem', paddingBottom: '11rem' }}
      >
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-24">
              <span className="text-prison-orange font-heading font-bold text-sm tracking-[0.3em] uppercase">Volunteer Roles</span>
              <h2 className="font-heading font-black text-4xl sm:text-5xl text-cream mt-5">We Need Your Skills</h2>
              <p className="mt-4 font-body text-cream/60 max-w-xl mx-auto">
                Volunteers with any of these skills are welcome. No experience in corrections required, just a genuine desire to make a difference.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {volunteerRoles.map((role, i) => (
              <FadeIn key={role.title} delay={i * 0.07}>
                <div className="p-7 rounded-xl bg-charcoal-mid border border-dcs-green/20 hover:border-dcs-gold/30 transition-all duration-300 group">
                  <div className="text-3xl mb-6">{role.icon}</div>
                  <h3 className="font-heading font-bold text-cream text-base mb-4">{role.title}</h3>
                  <p className="font-body text-cream/55 text-sm leading-relaxed">{role.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.4}>
            <div className="mt-14 text-center">
              <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-4 bg-dcs-green hover:bg-dcs-green-light text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200 border border-dcs-green-light/40">
                Register as a Volunteer <FiArrowRight size={16} />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Together */}
      <section
        className="px-8 sm:px-12 bg-dcs-green text-center"
        style={{ paddingTop: '10rem', paddingBottom: '10rem' }}
      >
        <FadeIn>
          <h2 className="font-heading font-black text-4xl text-cream mb-4">
            Together We Can Reduce Repeat Offending
          </h2>
          <p className="font-body text-cream/70 mb-8 max-w-2xl mx-auto">
            Join ROTSTAR NPC today. Whether you give R100 or R40,000, whether you coach a soccer team or sponsor a competition, you are directly fighting gangsterism, narcotics and crime in South African communities.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-4 bg-prison-orange hover:bg-prison-orange-light text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200 hover:shadow-[0_0_30px_rgba(212,90,0,0.5)]">
              Contact Us Today
            </Link>
            <Link href="/sponsorship" className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border-2 border-cream/30 hover:border-cream/70 hover:bg-cream/5 text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200">
              View Sponsorship Packages
            </Link>
          </div>
        </FadeIn>
      </section>
    </>
  )
}
