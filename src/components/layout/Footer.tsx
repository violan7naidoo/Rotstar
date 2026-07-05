import Link from 'next/link'
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi'

const quickLinks = [
  { href: '/about', label: 'About ROTSTAR' },
  { href: '/programmes', label: 'Our Programmes' },
  { href: '/impact', label: 'Our Impact' },
  { href: '/sponsorship', label: 'Sponsorship' },
  { href: '/get-involved', label: 'Get Involved' },
  { href: '/news', label: 'News & Updates' },
  { href: '/contact', label: 'Contact Us' },
]

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-dcs-green/30">

      {/* CTA Strip */}
      <div className="bg-dcs-green py-24 px-8 sm:px-12">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-8">
          <div>
            <h3 className="font-heading font-black text-2xl text-cream text-center">
              Together We Can Transform Lives
            </h3>
            <p className="text-cream/70 mt-3 font-body text-center">
              Every contribution helps keep offenders away from gangsterism and narcotics.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/get-involved"
              className="inline-flex items-center gap-3 px-8 py-4 bg-prison-orange hover:bg-prison-orange-light text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200 hover:shadow-[0_0_30px_rgba(212,90,0,0.5)]"
            >
              Donate Today
            </Link>
            <Link
              href="/sponsorship"
              className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border-2 border-cream/30 hover:border-cream/70 hover:bg-cream/5 text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200"
            >
              Become a Partner
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-8 sm:px-12 py-28 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">

        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-dcs-green border-2 border-prison-orange flex items-center justify-center">
              <span className="text-cream font-heading font-black text-sm tracking-wider">RS</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-heading font-black text-xl text-cream tracking-widest">ROTSTAR</span>
              <span className="text-[10px] text-prison-orange font-semibold tracking-[0.2em] uppercase">NPC</span>
            </div>
          </div>
          <p className="font-body text-sm text-cream/60 leading-relaxed mb-6">
            Rehabilitating Offenders Through Sports, Training And Recreation. Building hope, restoring lives, strengthening communities.
          </p>
          <div className="space-y-1 text-xs text-cream/40 font-body">
            <p>NPC Reg: 2026/499219/08</p>
            <p>NPO Registration: Application in Progress</p>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-heading font-bold text-cream tracking-wider uppercase text-sm mb-5 border-b border-dcs-green/40 pb-2">
            Quick Links
          </h4>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-body text-sm text-cream/60 hover:text-prison-orange transition-colors duration-200 flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 rounded-full bg-prison-orange/40 group-hover:bg-prison-orange transition-colors duration-200" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Programmes */}
        <div>
          <h4 className="font-heading font-bold text-cream tracking-wider uppercase text-sm mb-5 border-b border-dcs-green/40 pb-2">
            Our Focus
          </h4>
          <ul className="space-y-2">
            {[
              'Sports & Physical Training',
              'Recreation Activities',
              'Skills Development',
              'Substance Abuse Recovery',
              'Family Reintegration',
              'Father-Child Reconnection',
              'Community Reintegration',
            ].map((item) => (
              <li key={item} className="font-body text-sm text-cream/60 flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-dcs-gold/50" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-heading font-bold text-cream tracking-wider uppercase text-sm mb-5 border-b border-dcs-green/40 pb-2">
            Contact
          </h4>
          <div className="space-y-4">
            <a
              href="tel:0310076955"
              className="flex items-start gap-3 group"
            >
              <FiPhone className="text-prison-orange mt-0.5 shrink-0" size={16} />
              <span className="font-body text-sm text-cream/60 group-hover:text-cream transition-colors duration-200">
                031 007 6955
              </span>
            </a>
            <a
              href="mailto:admin@rotstar.org"
              className="flex items-start gap-3 group"
            >
              <FiMail className="text-prison-orange mt-0.5 shrink-0" size={16} />
              <span className="font-body text-sm text-cream/60 group-hover:text-cream transition-colors duration-200">
                admin@rotstar.org
              </span>
            </a>
            <div className="flex items-start gap-3">
              <FiMapPin className="text-prison-orange mt-0.5 shrink-0" size={16} />
              <span className="font-body text-sm text-cream/60">
                Malvern, Queensburgh<br />KwaZulu-Natal, South Africa
              </span>
            </div>
          </div>

          <div className="mt-6 p-3 rounded-md bg-dcs-green/10 border border-dcs-green/20">
            <p className="font-body text-xs text-dcs-gold font-semibold mb-1">Section 18A Tax Certificates</p>
            <p className="font-body text-xs text-cream/50">
              Corporate sponsors may qualify for tax benefits. Contact us for details.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-dcs-green/20 py-6 px-8 sm:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-cream/30 font-body">
          <p>© 2026 ROTSTAR NPC. All Rights Reserved.</p>
          <p className="text-center">
            Committed to rehabilitation, recovery, family reintegration and safer communities throughout South Africa.
          </p>
          <div className="flex gap-4">
            <Link href="/contact" className="hover:text-cream/60 transition-colors">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-cream/60 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
