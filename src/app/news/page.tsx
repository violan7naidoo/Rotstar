import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import FadeIn from '@/components/ui/FadeIn'
import { FiArrowRight, FiCalendar, FiTag } from 'react-icons/fi'

export const metadata: Metadata = {
  title: 'News & Updates',
  description: 'Latest news, programme updates, event announcements and success stories from ROTSTAR NPC.',
}

const articles = [
  {
    img: '/images/Zulu-dance4.jpeg',
    category: 'Events',
    date: 'June 2026',
    title: 'ROTSTAR Plans Landmark Zulu Dance Competition for November 2026',
    excerpt: 'We are actively seeking R40,000 in sponsorship to host a Zulu dance competition inside correctional facilities, a groundbreaking event that will introduce ROTSTAR to inmates and Correctional Services management across KwaZulu-Natal.',
    href: '#',
  },
  {
    img: '/images/community-1.jpg',
    category: 'Events',
    date: 'June 2026',
    title: 'Family Day Coming in November: No One Left Behind',
    excerpt: 'ROTSTAR is organising a Family Day event for November 2026, reconnecting incarcerated parents with their children. For offenders without visiting family, this day can bring deep sadness and depression, so ROTSTAR is committed to making sure no one is left behind on the day.',
    href: '#',
  },
  {
    img: '/images/sport-1.jpg',
    category: 'Programmes',
    date: 'June 2026',
    title: 'Soccer League Launches Inside KZN Correctional Facilities',
    excerpt: 'Structured soccer teams and leagues are now operating in KwaZulu-Natal correctional facilities. ROTSTAR is seeking sponsors for team kits, soccer balls, boots and league hosting. Sport is our most powerful rehabilitation tool.',
    href: '#',
  },
  {
    img: '/images/desk.jpeg',
    category: 'Programmes',
    date: 'June 2026',
    title: 'Vocational Training Courses Now Offered: Including Computer Literacy and Electrical Skills',
    excerpt: 'ROTSTAR has launched vocational training courses including computer literacy, electrical courses, aluminium manufacturing and performing arts with formal certificates, equipping offenders with skills for post-release employment.',
    href: '#',
  },
  {
    img: '/images/hero-1.jpg',
    category: 'Organisation',
    date: 'June 2026',
    title: 'ROTSTAR NPC Officially Registered, NPC Reg: 2026/499219/08',
    excerpt: 'ROTSTAR NPC is officially registered as a South African Non-Profit Company. With NPC registration number 2026/499219/08, we are now actively building partnerships with correctional services, corporate sponsors and community organisations.',
    href: '#',
  },
  {
    img: '/images/backround-slider-image.png',
    category: 'Community',
    date: 'June 2026',
    title: 'ROTSTAR Seeks Corporate Sponsors for Section 18A-Eligible Rehabilitation Programmes',
    excerpt: 'South African businesses can now partner with ROTSTAR NPC. Corporate sponsors receive Section 18A tax certificates (application in progress), brand visibility, event recognition and full CSI/CSR impact reporting.',
    href: '#',
  },
]

const categories = ['All', 'Events', 'Programmes', 'Organisation', 'Community']

export default function NewsPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative px-8 sm:px-12 min-h-[45vh] flex items-center overflow-hidden"
        style={{ paddingTop: '10rem', paddingBottom: '7rem' }}
      >
        <div className="absolute inset-0">
          <Image src="/images/hero-2.jpg" alt="ROTSTAR news" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/85 to-dcs-green-dark/60" />
        </div>
        <div className="relative max-w-7xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-12 bg-prison-orange" />
              <span className="text-prison-orange font-heading font-bold text-sm tracking-[0.3em] uppercase">What&apos;s Happening</span>
            </div>
            <h1 className="font-heading font-black text-5xl sm:text-6xl text-cream mb-5">
              News & <span className="text-dcs-gold">Updates</span>
            </h1>
            <p className="font-body text-cream/70 text-xl max-w-2xl leading-relaxed">
              The latest from ROTSTAR: programme launches, event announcements and the stories of change happening inside South African correctional facilities.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Filter bar */}
      <section
        className="px-8 sm:px-12 bg-charcoal-mid border-b border-dcs-green/20"
        style={{ paddingTop: '1.5rem', paddingBottom: '1.5rem' }}
      >
        <div className="max-w-7xl mx-auto flex flex-wrap gap-2">
          {categories.map((cat, i) => (
            <span
              key={cat}
              className={`px-4 py-2 rounded-md font-heading font-bold text-sm cursor-pointer transition-all duration-200 ${
                i === 0
                  ? 'bg-prison-orange text-cream'
                  : 'border border-dcs-green/30 text-cream/60 hover:border-prison-orange/40 hover:text-cream'
              }`}
            >
              {cat}
            </span>
          ))}
        </div>
      </section>

      {/* Featured article */}
      <section
        className="px-8 sm:px-12 bg-charcoal"
        style={{ paddingTop: '9rem', paddingBottom: '9rem' }}
      >
        <div className="max-w-7xl mx-auto">
          <FadeIn>
            <div className="group relative rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2 border border-dcs-green/20 hover:border-prison-orange/30 transition-all duration-300">
              <div className="relative aspect-video lg:aspect-auto min-h-64 overflow-hidden">
                <Image src={articles[0].img} alt={articles[0].title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1.5 bg-prison-orange text-cream font-heading font-bold text-xs rounded-full tracking-wide">Featured</span>
                </div>
              </div>
              <div className="p-8 lg:p-12 bg-charcoal-mid flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1.5 text-cream/40 text-xs font-body">
                    <FiTag size={12} />
                    <span>{articles[0].category}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-cream/40 text-xs font-body">
                    <FiCalendar size={12} />
                    <span>{articles[0].date}</span>
                  </div>
                </div>
                <h2 className="font-heading font-black text-2xl sm:text-3xl text-cream mb-4 leading-snug">{articles[0].title}</h2>
                <p className="font-body text-cream/65 leading-relaxed mb-6">{articles[0].excerpt}</p>
                <Link href={articles[0].href} className="inline-flex items-center gap-2 text-prison-orange font-heading font-bold hover:gap-4 transition-all duration-200">
                  Read More <FiArrowRight />
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Article grid */}
      <section
        className="px-8 sm:px-12 bg-charcoal"
        style={{ paddingBottom: '11rem' }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.slice(1).map((article, i) => (
            <FadeIn key={article.title} delay={i * 0.08}>
              <div className="group rounded-xl overflow-hidden border border-dcs-green/20 hover:border-prison-orange/30 transition-all duration-300 flex flex-col h-full">
                <div className="relative aspect-video overflow-hidden">
                  <Image src={article.img} alt={article.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 bg-charcoal/80 backdrop-blur-sm text-cream font-heading font-bold text-xs rounded-full border border-dcs-green/30">
                      {article.category}
                    </span>
                  </div>
                </div>
                <div className="p-8 bg-charcoal-mid flex-1 flex flex-col">
                  <div className="flex items-center gap-1.5 text-cream/35 text-xs font-body mb-4">
                    <FiCalendar size={11} />
                    <span>{article.date}</span>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-cream mb-4 leading-snug flex-1">{article.title}</h3>
                  <p className="font-body text-cream/55 text-sm leading-relaxed mb-7 line-clamp-3">{article.excerpt}</p>
                  <Link href={article.href} className="inline-flex items-center gap-1.5 text-prison-orange font-heading font-bold text-sm hover:gap-3 transition-all duration-200">
                    Read More <FiArrowRight />
                  </Link>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Newsletter / Alert */}
      <section
        className="px-8 sm:px-12 bg-dcs-green-dark border-t border-dcs-green/30"
        style={{ paddingTop: '9rem', paddingBottom: '9rem' }}
      >
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <h2 className="font-heading font-black text-3xl text-cream mb-5">Stay Updated</h2>
            <p className="font-body text-cream/65 mb-8">
              Be the first to know about upcoming events, sponsorship opportunities and programme updates from ROTSTAR NPC.
            </p>
            <Link href="/contact" className="inline-flex items-center gap-3 px-8 py-4 bg-prison-orange hover:bg-prison-orange-light text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200 hover:shadow-[0_0_30px_rgba(212,90,0,0.5)]">
              Get In Touch <FiArrowRight size={16} />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
