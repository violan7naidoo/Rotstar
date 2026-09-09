import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import FadeIn from '@/components/ui/FadeIn'
import ConceptImage from '@/components/ui/ConceptImage'
import { FiArrowRight, FiCheck } from 'react-icons/fi'

export const metadata: Metadata = {
  title: 'Programmes | ROTSTAR NPC',
  description: "Explore ROTSTAR's four rehabilitation pillars: Sports Development, Skills Development, Recreation & Culture, and Family & Community Reintegration.",
}

const programmes = [
  {
    number: '01',
    title: 'Sports Development',
    subtitle: 'Sport Over Gangsterism',
    img: '/images/sports2.jpeg',
    lead: 'We give offenders something meaningful to train for, compete in and support their teams, replacing idleness, gangsterism and drug abuse with discipline, teamwork and achievement.',
    desc: 'ROTSTAR uses structured sporting and recreational activities to build the mental and physical discipline that prevents re-offending. When offenders have a team to train with, goals to chase, matches to win and team support, the pull of the gang loses its power. Our sports programmes are open to all offenders regardless of background.',
    activities: [
      'Soccer',
      'Netball',
      'Volleyball',
      'Fitness & Wellness',
      'Coaching Clinics',
      'Recreational Tournaments',
    ],
    outcomes: [
      'Physical fitness and healthy lifestyle',
      'Teamwork and leadership development',
      'Discipline and personal accountability',
      'Positive competitive mindset',
      'Mental wellbeing and stress management',
      'Self-esteem and personal confidence',
    ],
    sponsorNote: 'We are seeking sponsors for financial support, sports and recreational equipment, team kits, training equipment, skills sponsorship and second-chance partners.',
  },
  {
    number: '02',
    title: 'Skills Development',
    subtitle: 'Accredited Training for Employment',
    img: '/images/desk2.jpeg',
    lead: 'SETA-approved accredited training programmes leading to nationally recognised certificates, giving offenders practical skills to improve their employment opportunities after release.',
    desc: 'Without employment opportunities, release from prison often leads straight back to crime. ROTSTAR provides access to industry-relevant SETA-approved vocational training. These are not just courses, they are pathways to legitimate income and productive futures. All programmes lead to nationally recognised qualifications.',
    activities: [
      'Aluminium Windows & Doors',
      'Forklift Operator Training',
      'Carpentry',
      'Plumbing',
      'Welding',
      'Painting',
      'Basic Electrical',
      'Computer Literacy',
      'Microsoft Office',
      'Occupational Health & Safety',
    ],
    outcomes: [
      'Nationally recognised certificates',
      'SETA-approved qualifications',
      'Improved post-release employment prospects',
      'Practical hands-on trade skills',
      'Computer and digital literacy',
      'Workplace safety awareness',
    ],
    sponsorNote: 'Sponsor a training programme, fund a course, or partner with us to deliver SETA-approved training.',
  },
  {
    number: '03',
    title: 'Recreation & Culture',
    subtitle: 'Identity, Pride & Belonging',
    img: '/images/Zulu-dance3.jpeg',
    lead: 'Cultural expression gives participants identity, pride and a sense of belonging, powerful alternatives to gang identity and destructive behaviour.',
    desc: 'Our recreational and cultural programmes give offenders a source of pride and belonging that does not depend on gang affiliation. Traditional Zulu dancing and Isicathamiya connect participants to their heritage, build team discipline, and provide creative expression that displaces negative behaviour with something meaningful and beautiful.',
    activities: [
      'Traditional Zulu Dancing',
      'Isicathamiya',
      'Cultural Competitions',
      'Performance & Showcase Events',
    ],
    outcomes: [
      'Cultural identity and heritage connection',
      'Creative expression and performance skills',
      'Team discipline through choreography',
      'Self-worth outside of gang identity',
      'Competition experience and achievement',
      'Community pride and recognition',
    ],
    sponsorNote: 'We need R40,000 to host our inaugural Zulu Dance Competition, one of our upcoming events.',
  },
  {
    number: '04',
    title: 'Family & Community Reintegration',
    subtitle: 'Restoring Families & Communities',
    img: '/images/backround-slider-image.png',
    graphic: true, // ROTSTAR logo artwork, not an AI concept photo
    lead: 'Successful rehabilitation extends beyond the Correctional Centre. ROTSTAR works with families, communities and employers to ensure offenders return to society ready to contribute productively.',
    desc: 'A person who is reconnected with their family, who has children waiting for them, employers ready to take them on and communities prepared to accept them, is a person with every reason not to return to prison. ROTSTAR builds these bridges before release, not after.',
    activities: [
      'Family Workshops',
      'Community Awareness Programmes',
      'Mentorship',
      'Employer Partnerships',
      'Post-release Support',
      'Parent-Child Reconnection Events',
    ],
    outcomes: [
      'Restored family relationships',
      'Community acceptance and support',
      'Employment pathways post-release',
      'Responsible parenting development',
      'Social support network building',
      'Reduced risk of repeat offending',
    ],
    callout: {
      title: 'No One Left Behind',
      body: 'On Family Day, not every offender has a visitor waiting for them. For those without family able to attend, the day can bring deep sadness and depression, watching others reunite while feeling forgotten. ROTSTAR is committed to making sure no one is left behind, offering every participant care, encouragement and a sense of belonging, family or not.',
    },
    sponsorNote: 'Sponsor our Family Day events and help restore bonds between parents and children.',
  },
]

export default function ProgrammesPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative px-8 sm:px-12 min-h-[55vh] flex items-center overflow-hidden"
        style={{ paddingTop: '10rem', paddingBottom: '7rem' }}
      >
        <div className="absolute inset-0">
          <ConceptImage src="/images/sports3.jpeg" alt="ROTSTAR programmes" className="object-cover" variant="caption" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/85 to-dcs-green-dark/60" />
        </div>
        <div className="relative max-w-7xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-12 bg-prison-orange" />
              <span className="text-prison-orange font-heading font-bold text-sm tracking-[0.3em] uppercase">What We Do</span>
            </div>
            <h1 className="font-heading font-black text-5xl sm:text-6xl text-cream mb-5">
              Our <span className="text-dcs-gold">Programmes</span>
            </h1>
            <p className="font-body text-cream/70 text-xl max-w-2xl leading-relaxed">
              Four pillars of rehabilitation: Sports Development, Skills Development, Recreation &amp; Culture,
              and Family &amp; Community Reintegration, each designed to transform lives from the inside out.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Programmes */}
      {programmes.map((prog, idx) => (
        <section
          key={prog.number}
          className={`px-8 sm:px-12 ${idx % 2 === 0 ? 'bg-charcoal' : 'bg-charcoal-mid'}`}
          style={{ paddingTop: '7rem', paddingBottom: '7rem' }}
        >
          <div className="max-w-7xl mx-auto">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-20 items-start ${idx % 2 !== 0 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
              {/* Image */}
              <FadeIn direction={idx % 2 === 0 ? 'right' : 'left'}>
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] sticky top-28">
                  {prog.graphic ? (
                    <Image src={prog.img} alt={prog.title} fill className="object-cover" />
                  ) : (
                    <ConceptImage src={prog.img} alt={prog.title} className="object-cover" position="top-right" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="font-heading font-black text-7xl text-white/10">{prog.number}</span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1.5 bg-prison-orange/90 rounded-md font-heading font-bold text-cream text-xs tracking-wide uppercase">
                      {prog.subtitle}
                    </span>
                  </div>
                </div>
              </FadeIn>

              {/* Content */}
              <FadeIn direction={idx % 2 === 0 ? 'left' : 'right'}>
                <div>
                  <span className="text-prison-orange font-heading font-bold text-sm tracking-[0.3em] uppercase">Pillar {prog.number}</span>
                  <h2 className="font-heading font-black text-3xl sm:text-4xl text-cream mt-5 mb-4">{prog.title}</h2>
                  <p className="font-body text-cream font-semibold text-lg leading-relaxed mb-7">{prog.lead}</p>
                  <p className="font-body text-cream/65 leading-relaxed mb-8">{prog.desc}</p>

                  {prog.callout && (
                    <div className="p-5 rounded-xl bg-prison-orange/10 border border-prison-orange/30 mb-8">
                      <p className="font-heading font-black text-prison-orange text-sm tracking-widest uppercase mb-2">{prog.callout.title}</p>
                      <p className="font-body text-sm text-cream/70 leading-relaxed">{prog.callout.body}</p>
                    </div>
                  )}

                  <h3 className="font-heading font-bold text-cream text-sm tracking-wider uppercase mb-4 border-b border-dcs-green/30 pb-2">
                    Activities &amp; Focus Areas
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
                    {prog.activities.map((activity) => (
                      <div key={activity} className="flex items-start gap-2.5">
                        <FiCheck className="text-prison-orange shrink-0 mt-0.5" size={15} />
                        <span className="font-body text-sm text-cream/80">{activity}</span>
                      </div>
                    ))}
                  </div>

                  <h3 className="font-heading font-bold text-cream text-sm tracking-wider uppercase mb-4 border-b border-dcs-green/30 pb-2">
                    Programme Outcomes
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-8">
                    {prog.outcomes.map((outcome) => (
                      <div key={outcome} className="flex items-start gap-2.5">
                        <FiCheck className="text-dcs-gold shrink-0 mt-0.5" size={15} />
                        <span className="font-body text-sm text-cream/70">{outcome}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-xl bg-dcs-gold/10 border border-dcs-gold/25 mb-6">
                    <p className="font-body text-sm text-dcs-gold font-semibold">Sponsorship Opportunity</p>
                    <p className="font-body text-sm text-cream/65 mt-1">{prog.sponsorNote}</p>
                  </div>

                  <Link
                    href="/sponsorship"
                    className="inline-flex items-center gap-3 px-6 py-3 bg-prison-orange hover:bg-prison-orange-light text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200 hover:shadow-[0_0_30px_rgba(212,90,0,0.5)]"
                  >
                    Sponsor This Programme <FiArrowRight size={16} />
                  </Link>
                </div>
              </FadeIn>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="py-28 px-8 sm:px-12 bg-dcs-green text-center">
        <FadeIn>
          <h2 className="font-heading font-black text-4xl text-cream mb-4">Support Our Programmes</h2>
          <p className="font-body text-cream/70 mb-8 max-w-xl mx-auto">
            Each programme depends on generous supporters, sponsors and volunteers. Your contribution directly
            funds sports equipment, SETA-approved training, event hosting and family reintegration initiatives.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/get-involved" className="inline-flex items-center gap-3 px-8 py-4 bg-prison-orange hover:bg-prison-orange-light text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200 hover:shadow-[0_0_30px_rgba(212,90,0,0.5)]">
              Donate Now <FiArrowRight size={16} />
            </Link>
            <Link href="/sponsorship" className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border-2 border-cream/30 hover:border-cream/70 hover:bg-cream/5 text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200">
              Sponsorship Options <FiArrowRight size={16} />
            </Link>
          </div>
        </FadeIn>
      </section>
    </>
  )
}
