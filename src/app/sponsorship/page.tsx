import type { Metadata } from 'next'
import Link from 'next/link'
import FadeIn from '@/components/ui/FadeIn'
import ConceptImage from '@/components/ui/ConceptImage'
import { FiArrowRight, FiCheck } from 'react-icons/fi'

export const metadata: Metadata = {
  title: 'Sponsorship & Partnerships | ROTSTAR NPC',
  description: 'Support ROTSTAR NPC. Every sponsorship helps transform lives: reduce gangsterism, reduce drug abuse, develop employable skills and build safer communities.',
}

const waysToDonate = [
  'Sports Programmes',
  'SETA-approved Skills Training',
  'Recreational Activities',
  'Training Equipment',
  'Sports Equipment',
  'Community Reintegration Programmes',
]

const otherWays = [
  { icon: '⚽', label: 'Sponsor Sports Equipment' },
  { icon: '🔧', label: 'Sponsor Training Equipment' },
  { icon: '💻', label: 'Sponsor Computers' },
  { icon: '📜', label: 'Sponsor Accredited Training' },
  { icon: '🎭', label: 'Sponsor Recreational Activities' },
  { icon: '🏅', label: 'Sponsor Nationally Recognised Certificates' },
  { icon: '🤝', label: 'Volunteer Your Skills' },
]

const whyReasons = [
  { icon: '🚫', label: 'Reduce Gangsterism' },
  { icon: '💊', label: 'Reduce Drug Abuse' },
  { icon: '🔄', label: 'Reduce Recidivism' },
  { icon: '💼', label: 'Develop Employable Skills' },
  { icon: '👨‍👩‍👧', label: 'Strengthen Families' },
  { icon: '🏘️', label: 'Build Safer Communities' },
]

const packages = [
  {
    tier: 'Bronze',
    amount: 'R5,000',
    tag: 'Entry Level',
    color: 'from-amber-700 to-amber-900',
    borderColor: 'border-amber-700/40',
    benefits: [
      'Certificate of appreciation',
      'Listing on our website',
      'Social media recognition post',
      'Section 18A tax certificate (once approved)',
      'Quarterly impact report',
    ],
  },
  {
    tier: 'Silver',
    amount: 'R15,000',
    tag: 'Most Popular',
    color: 'from-slate-400 to-slate-600',
    borderColor: 'border-slate-400/40',
    featured: true,
    benefits: [
      'Everything in Bronze',
      'Logo on programme materials',
      'Logo on event banners',
      'Branding on participant T-shirts',
      'Dedicated social media feature post',
      'Bi-monthly impact report with photos',
      'Invitation to attend our events',
    ],
  },
  {
    tier: 'Gold',
    amount: 'R40,000',
    tag: 'Event Sponsor',
    color: 'from-dcs-gold to-dcs-gold-dark',
    borderColor: 'border-dcs-gold/40',
    benefits: [
      'Everything in Silver',
      'Exclusive event naming rights',
      'Premium branding on all event materials',
      'Stage/venue branding at events',
      'Speaking opportunity at events',
      'Full CSI/CSR impact report for company records',
      'Annual partner recognition award',
      'First right of refusal for future events',
    ],
  },
]

const events = [
  {
    title: 'Zulu Dance Competition',
    date: 'Upcoming Event',
    need: 'R40,000',
    desc: 'A landmark cultural event inside correctional facilities. This competition introduces ROTSTAR to inmates and Correctional Services management, your sponsorship launches the programme.',
  },
  {
    title: 'Family Day: No One Left Behind',
    date: 'Upcoming Event',
    need: 'Sponsors Welcome',
    desc: 'Reconnecting incarcerated parents with their children. For offenders whose families cannot attend, the day often brings deep sadness and depression, watching others reunite while they are left waiting. Your sponsorship helps us make sure no one is left behind.',
  },
  {
    title: 'Soccer League & Teams',
    date: 'Ongoing',
    need: 'Equipment & Kit Sponsors',
    desc: 'Organised soccer teams inside facilities need kits, boots, balls and league hosting. Your sponsorship puts sport in the hands of offenders who need it most.',
  },
]

export default function SponsorshipPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative px-8 sm:px-12 min-h-[55vh] flex items-center overflow-hidden"
        style={{ paddingTop: '10rem', paddingBottom: '7rem' }}
      >
        <div className="absolute inset-0">
          <ConceptImage src="/images/sports3.jpeg" alt="ROTSTAR sponsorship" className="object-cover" variant="caption" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/85 to-dcs-green-dark/60" />
        </div>
        <div className="relative max-w-7xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-12 bg-prison-orange" />
              <span className="text-prison-orange font-heading font-bold text-sm tracking-[0.3em] uppercase">Corporate Partnerships</span>
            </div>
            <h1 className="font-heading font-black text-5xl sm:text-6xl text-cream mb-5">
              Support <span className="text-dcs-gold">ROTSTAR</span>
            </h1>
            <p className="font-body text-cream/70 text-xl max-w-2xl leading-relaxed">
              Every sponsorship helps transform lives. By supporting ROTSTAR today, you are investing in
              offender rehabilitation while helping build safer communities.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Financial Sponsorship */}
      <section className="py-28 px-8 sm:px-12 bg-charcoal">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <FadeIn direction="right">
            <span className="text-prison-orange font-heading font-bold text-sm tracking-[0.3em] uppercase">Financial Sponsorship</span>
            <h2 className="font-heading font-black text-4xl text-cream mt-4 mb-8">
              Make a Direct Financial Contribution
            </h2>
            <p className="font-body text-cream/70 leading-relaxed mb-6">
              Businesses, organisations and individuals can make financial sponsorships directly into the
              official ROTSTAR NPC bank account to support offender rehabilitation programmes.
            </p>
            <p className="font-body text-cream/70 leading-relaxed mb-8">
              Financial sponsorships assist with:
            </p>
            <div className="space-y-3 mb-10">
              {waysToDonate.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <FiCheck className="text-dcs-gold shrink-0" size={16} />
                  <span className="font-body text-cream/80">{item}</span>
                </div>
              ))}
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-prison-orange hover:bg-prison-orange-light text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200 hover:shadow-[0_0_30px_rgba(212,90,0,0.5)]"
            >
              Enquire About Sponsorship <FiArrowRight size={16} />
            </Link>
          </FadeIn>

          <FadeIn direction="left">
            <div className="p-10 rounded-2xl bg-charcoal-mid border border-dcs-green/20">
              <p className="font-heading font-bold text-cream/50 text-xs tracking-[0.3em] uppercase mb-6">Other Ways to Support</p>
              <div className="grid grid-cols-1 gap-4">
                {otherWays.map((way) => (
                  <div key={way.label} className="flex items-center gap-4 p-4 rounded-xl bg-charcoal/60 border border-dcs-green/15 hover:border-prison-orange/30 transition-all duration-200">
                    <span className="text-2xl">{way.icon}</span>
                    <span className="font-heading font-bold text-cream text-sm">{way.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Why Sponsor */}
      <section className="py-28 px-8 sm:px-12 bg-dcs-green-dark">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-20">
              <span className="text-dcs-gold font-heading font-bold text-sm tracking-[0.3em] uppercase">Why It Matters</span>
              <h2 className="font-heading font-black text-4xl sm:text-5xl text-cream mt-5">
                Why Sponsor ROTSTAR?
              </h2>
              <p className="mt-4 font-body text-cream/60 max-w-2xl mx-auto">
                Your support helps address the root causes of crime and builds a safer, stronger South Africa.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {whyReasons.map((reason, i) => (
              <FadeIn key={reason.label} delay={i * 0.08}>
                <div className="p-8 rounded-xl bg-charcoal/50 border border-dcs-green/20 hover:border-dcs-gold/30 transition-all duration-300 flex items-center gap-5">
                  <div className="text-4xl shrink-0">{reason.icon}</div>
                  <h3 className="font-heading font-bold text-cream text-xl">{reason.label}</h3>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="py-28 px-8 sm:px-12 bg-charcoal">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-20">
              <span className="text-prison-orange font-heading font-bold text-sm tracking-[0.3em] uppercase">Sponsorship Tiers</span>
              <h2 className="font-heading font-black text-4xl sm:text-5xl text-cream mt-5">
                Choose Your Level of Impact
              </h2>
              <p className="mt-4 font-body text-cream/60 max-w-xl mx-auto">
                All packages include a Section 18A tax certificate once approved. Custom packages available, contact us to discuss.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {packages.map((pkg, i) => (
              <FadeIn key={pkg.tier} delay={i * 0.1}>
                <div className={`relative rounded-2xl overflow-hidden border ${pkg.borderColor} ${pkg.featured ? 'shadow-[0_0_40px_rgba(212,90,0,0.2)] scale-105' : ''} transition-all duration-300 h-full flex flex-col`}>
                  {pkg.featured && (
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-prison-orange to-transparent" />
                  )}
                  <div className={`bg-gradient-to-br ${pkg.color} p-8`}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-heading font-black text-white/80 text-xs tracking-widest uppercase">{pkg.tag}</span>
                      {pkg.featured && (
                        <span className="px-2 py-0.5 bg-white/20 rounded-full font-heading font-bold text-white text-xs">✦ Recommended</span>
                      )}
                    </div>
                    <h3 className="font-heading font-black text-3xl text-white">{pkg.tier}</h3>
                    <div className="font-heading font-black text-5xl text-white mt-2">{pkg.amount}</div>
                    <p className="font-body text-white/60 text-xs mt-1">per sponsorship</p>
                  </div>

                  <div className="p-8 bg-charcoal-mid flex-1 flex flex-col">
                    <ul className="space-y-3 flex-1">
                      {pkg.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-2.5">
                          <FiCheck className="text-dcs-gold shrink-0 mt-0.5" size={15} />
                          <span className="font-body text-sm text-cream/75">{b}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/contact"
                      className={`mt-6 inline-flex items-center justify-center gap-3 w-full px-6 py-3 font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200 ${
                        pkg.featured
                          ? 'bg-prison-orange hover:bg-prison-orange-light text-cream hover:shadow-[0_0_30px_rgba(212,90,0,0.5)]'
                          : 'bg-transparent border-2 border-cream/30 hover:border-cream/70 hover:bg-cream/5 text-cream'
                      }`}
                    >
                      Become a {pkg.tier} Sponsor
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.3}>
            <div className="mt-16 p-6 rounded-xl bg-charcoal-mid/60 border border-dcs-green/20 text-center">
              <p className="font-body text-cream/60">
                Looking for a custom package? We accommodate once-off donations, equipment donations, in-kind contributions and multi-year partnerships.{' '}
                <Link href="/contact" className="text-dcs-gold hover:text-dcs-gold-light font-semibold underline underline-offset-2">
                  Contact us to discuss.
                </Link>
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Event Sponsorship */}
      <section className="py-28 px-8 sm:px-12 bg-charcoal-mid">
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="text-center mb-20">
              <span className="text-prison-orange font-heading font-bold text-sm tracking-[0.3em] uppercase">Upcoming Events</span>
              <h2 className="font-heading font-black text-4xl sm:text-5xl text-cream mt-5">
                Sponsor a Specific Event
              </h2>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {events.map((event, i) => (
              <FadeIn key={event.title} delay={i * 0.1}>
                <div className="p-9 rounded-xl bg-charcoal border border-dcs-green/20 hover:border-prison-orange/30 transition-all duration-300 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-heading font-bold text-xs text-cream/40 tracking-widest uppercase">{event.date}</span>
                    <span className="px-2.5 py-1 bg-dcs-gold/15 border border-dcs-gold/25 rounded-md font-heading font-bold text-dcs-gold text-xs">
                      {event.need}
                    </span>
                  </div>
                  <h3 className="font-heading font-bold text-xl text-cream mb-4">{event.title}</h3>
                  <p className="font-body text-sm text-cream/60 leading-relaxed flex-1">{event.desc}</p>
                  <Link
                    href="/contact"
                    className="mt-6 inline-flex items-center gap-2 text-prison-orange font-heading font-bold text-sm hover:gap-3 transition-all duration-200"
                  >
                    Enquire Now <FiArrowRight />
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Tax-Smart Giving */}
      <section className="py-20 px-8 sm:px-12 bg-dcs-green-dark border-y border-dcs-green/30">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="flex flex-col md:flex-row items-start gap-8">
              <div className="text-6xl shrink-0">📋</div>
              <div>
                <h3 className="font-heading font-bold text-2xl text-cream mb-3">Tax-Smart Giving</h3>
                <p className="font-body text-cream/70 leading-relaxed mb-4">
                  ROTSTAR NPC is currently seeking Public Benefit Organisation (PBO) and Section 18A approval
                  from the South African Revenue Service (SARS).
                </p>
                <p className="font-body text-cream/70 leading-relaxed">
                  Once approved, qualifying donations to ROTSTAR will be <strong className="text-cream">tax deductible
                  in terms of Section 18A of the Income Tax Act</strong>, and eligible donors will receive an official
                  Section 18A tax certificate. By supporting ROTSTAR today, you are investing in offender
                  rehabilitation while helping build safer communities.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 px-8 sm:px-12 bg-charcoal text-center">
        <FadeIn>
          <h2 className="font-heading font-black text-4xl text-cream mb-4">Ready to Partner With ROTSTAR?</h2>
          <p className="font-body text-cream/70 mb-8 max-w-xl mx-auto">
            Contact us today to discuss how your business, organisation or individual contribution can make a
            real difference in South African communities.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-4 bg-prison-orange hover:bg-prison-orange-light text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200 hover:shadow-[0_0_30px_rgba(212,90,0,0.5)]">
            Contact Us Today <FiArrowRight size={16} />
          </Link>
        </FadeIn>
      </section>
    </>
  )
}
