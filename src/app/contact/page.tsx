'use client'

import Link from 'next/link'
import FadeIn from '@/components/ui/FadeIn'
import ConceptImage from '@/components/ui/ConceptImage'
import { FiPhone, FiMail, FiMapPin, FiArrowRight, FiSend } from 'react-icons/fi'
import { useForm } from 'react-hook-form'
import { useState } from 'react'

type FormData = {
  name: string
  organisation: string
  email: string
  phone: string
  subject: string
  message: string
  type: string
}

const emails = [
  { address: 'admin@rotstar.org', label: 'General' },
  { address: 'enquiries@rotstar.org', label: 'Enquiries' },
  { address: 'donations@rotstar.org', label: 'Donations' },
  { address: 'finance@rotstar.org', label: 'Finance' },
  { address: 'sponsorships@rotstar.org', label: 'Sponsorships' },
]

const bankDetails = [
  { label: 'Bank', value: 'First National Bank (FNB)' },
  { label: 'Account Name', value: 'ROTSTAR NPC' },
  { label: 'Account Type', value: 'Gold Business Account' },
  { label: 'Account Number', value: '63216244094' },
  { label: 'Branch Code', value: '250655' },
]

function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>()

  const onSubmit = (data: FormData) => {
    console.log(data)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-6">✅</div>
        <h3 className="font-heading font-black text-2xl text-cream mb-3">Message Sent!</h3>
        <p className="font-body text-cream/65">Thank you for reaching out. We will get back to you as soon as possible.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block font-heading font-bold text-xs text-cream/50 tracking-widest uppercase mb-2">Full Name *</label>
          <input
            {...register('name', { required: true })}
            className={`w-full px-4 py-3 rounded-md bg-charcoal border ${errors.name ? 'border-red-500' : 'border-dcs-green/30'} text-cream font-body text-sm focus:outline-none focus:border-prison-orange transition-colors duration-200 placeholder:text-cream/20`}
            placeholder="Your full name"
          />
        </div>
        <div>
          <label className="block font-heading font-bold text-xs text-cream/50 tracking-widest uppercase mb-2">Organisation</label>
          <input
            {...register('organisation')}
            className="w-full px-4 py-3 rounded-md bg-charcoal border border-dcs-green/30 text-cream font-body text-sm focus:outline-none focus:border-prison-orange transition-colors duration-200 placeholder:text-cream/20"
            placeholder="Optional"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block font-heading font-bold text-xs text-cream/50 tracking-widest uppercase mb-2">Email Address *</label>
          <input
            {...register('email', { required: true, pattern: /^\S+@\S+\.\S+$/ })}
            type="email"
            className={`w-full px-4 py-3 rounded-md bg-charcoal border ${errors.email ? 'border-red-500' : 'border-dcs-green/30'} text-cream font-body text-sm focus:outline-none focus:border-prison-orange transition-colors duration-200 placeholder:text-cream/20`}
            placeholder="your@email.com"
          />
        </div>
        <div>
          <label className="block font-heading font-bold text-xs text-cream/50 tracking-widest uppercase mb-2">Telephone</label>
          <input
            {...register('phone')}
            type="tel"
            className="w-full px-4 py-3 rounded-md bg-charcoal border border-dcs-green/30 text-cream font-body text-sm focus:outline-none focus:border-prison-orange transition-colors duration-200 placeholder:text-cream/20"
            placeholder="Optional"
          />
        </div>
      </div>

      <div>
        <label className="block font-heading font-bold text-xs text-cream/50 tracking-widest uppercase mb-2">I am enquiring about</label>
        <select
          {...register('type')}
          className="w-full px-4 py-3 rounded-md bg-charcoal border border-dcs-green/30 text-cream font-body text-sm focus:outline-none focus:border-prison-orange transition-colors duration-200"
        >
          <option value="donation">Making a Donation</option>
          <option value="sponsorship">Corporate Sponsorship</option>
          <option value="volunteering">Volunteering</option>
          <option value="partnership">Organisational Partnership</option>
          <option value="training">Accredited Training Partnership</option>
          <option value="government">Government Department</option>
          <option value="general">General Enquiry</option>
        </select>
      </div>

      <div>
        <label className="block font-heading font-bold text-xs text-cream/50 tracking-widest uppercase mb-2">Subject *</label>
        <input
          {...register('subject', { required: true })}
          className={`w-full px-4 py-3 rounded-md bg-charcoal border ${errors.subject ? 'border-red-500' : 'border-dcs-green/30'} text-cream font-body text-sm focus:outline-none focus:border-prison-orange transition-colors duration-200 placeholder:text-cream/20`}
          placeholder="Brief subject"
        />
      </div>

      <div>
        <label className="block font-heading font-bold text-xs text-cream/50 tracking-widest uppercase mb-2">Message *</label>
        <textarea
          {...register('message', { required: true })}
          rows={5}
          className={`w-full px-4 py-3 rounded-md bg-charcoal border ${errors.message ? 'border-red-500' : 'border-dcs-green/30'} text-cream font-body text-sm focus:outline-none focus:border-prison-orange transition-colors duration-200 placeholder:text-cream/20 resize-none`}
          placeholder="Tell us how you would like to support ROTSTAR, or ask us anything..."
        />
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 bg-prison-orange hover:bg-prison-orange-light text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200 hover:shadow-[0_0_30px_rgba(212,90,0,0.5)]"
      >
        <FiSend size={18} />
        Submit
      </button>
    </form>
  )
}

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative px-8 sm:px-12 min-h-[45vh] flex items-center overflow-hidden"
        style={{ paddingTop: '10rem', paddingBottom: '7rem' }}
      >
        <div className="absolute inset-0">
          <ConceptImage src="/images/hero-2.jpg" alt="Contact ROTSTAR" className="object-cover" variant="caption" />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/85 to-dcs-green-dark/60" />
        </div>
        <div className="relative max-w-7xl mx-auto">
          <FadeIn>
            <div className="flex items-center gap-3 mb-5">
              <div className="h-px w-12 bg-prison-orange" />
              <span className="text-prison-orange font-heading font-bold text-sm tracking-[0.3em] uppercase">Reach Out</span>
            </div>
            <h1 className="font-heading font-black text-5xl sm:text-6xl text-cream mb-5">
              Contact <span className="text-dcs-gold">ROTSTAR</span>
            </h1>
            <p className="font-body text-cream/70 text-xl max-w-2xl leading-relaxed">
              We welcome enquiries from government departments, sponsors, donors, businesses, training providers
              and community organisations.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Contact section */}
      <section
        className="px-8 sm:px-12 bg-charcoal"
        style={{ paddingTop: '7rem', paddingBottom: '7rem' }}
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">

          {/* Form */}
          <FadeIn direction="right">
            <div className="p-10 rounded-2xl bg-charcoal-mid border border-dcs-green/20">
              <h2 className="font-heading font-black text-3xl text-cream mb-2">Send Us a Message</h2>
              <p className="font-body text-cream/55 text-sm mb-8">We respond to all enquiries within 48 hours.</p>
              <ContactForm />
            </div>
          </FadeIn>

          {/* Contact details */}
          <FadeIn direction="left">
            <div className="space-y-8">
              <div>
                <h2 className="font-heading font-black text-3xl text-cream mb-6">Get In Touch</h2>

                {/* Email addresses */}
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-prison-orange/15 border border-prison-orange/25 flex items-center justify-center shrink-0">
                      <FiMail className="text-prison-orange" size={18} />
                    </div>
                    <p className="font-heading font-bold text-xs text-cream/40 tracking-widest uppercase">Email</p>
                  </div>
                  <div className="pl-3 space-y-3 border-l-2 border-dcs-green/20">
                    {emails.map((e) => (
                      <div key={e.address} className="flex items-center justify-between gap-4">
                        <a
                          href={`mailto:${e.address}`}
                          className="font-body text-cream/80 hover:text-prison-orange transition-colors duration-200 text-sm"
                        >
                          {e.address}
                        </a>
                        <span className="font-heading font-bold text-xs text-cream/30 tracking-wide uppercase shrink-0">{e.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Phone */}
                <a href="tel:0310076950" className="flex items-center gap-4 group mb-5">
                  <div className="w-10 h-10 rounded-xl bg-prison-orange/15 border border-prison-orange/25 flex items-center justify-center group-hover:bg-prison-orange/25 transition-colors duration-200 shrink-0">
                    <FiPhone className="text-prison-orange" size={18} />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-xs text-cream/40 tracking-widest uppercase mb-0.5">Phone</p>
                    <p className="font-body text-cream group-hover:text-prison-orange transition-colors duration-200">031 007 6950</p>
                  </div>
                </a>

                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-prison-orange/15 border border-prison-orange/25 flex items-center justify-center shrink-0">
                    <FiMapPin className="text-prison-orange" size={18} />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-xs text-cream/40 tracking-widest uppercase mb-0.5">Address</p>
                    <p className="font-body text-cream/80 leading-relaxed">
                      4th Avenue<br />
                      Malvern<br />
                      Queensburgh<br />
                      KwaZulu-Natal, 4055<br />
                      South Africa
                    </p>
                  </div>
                </div>
              </div>

              {/* Registration info */}
              <div className="p-8 rounded-xl bg-dcs-green/10 border border-dcs-green/25">
                <h3 className="font-heading font-bold text-cream mb-4">Organisation Details</h3>
                <div className="space-y-2 text-sm font-body">
                  <div className="flex justify-between">
                    <span className="text-cream/50">NPC Registration</span>
                    <span className="text-cream font-semibold">2026/499219/08</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-cream/50">NPO Registration</span>
                    <span className="text-dcs-gold font-semibold">Application in Progress</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-cream/50">PBO / Section 18A</span>
                    <span className="text-dcs-gold font-semibold">Application in Progress</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-cream/50">Province</span>
                    <span className="text-cream font-semibold">KwaZulu-Natal</span>
                  </div>
                </div>
              </div>

              {/* Banking details */}
              <div className="p-8 rounded-xl bg-dcs-green/10 border border-dcs-green/25">
                <h3 className="font-heading font-bold text-cream mb-4">Banking Details</h3>
                <div className="space-y-2 text-sm font-body">
                  {bankDetails.map((detail) => (
                    <div key={detail.label} className="flex justify-between">
                      <span className="text-cream/50">{detail.label}</span>
                      <span className="text-cream font-semibold">{detail.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Enquiry types */}
              <div>
                <h3 className="font-heading font-bold text-cream mb-4">We Welcome Enquiries From</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Government Departments',
                    'Corporate Sponsors',
                    'Individual Donors',
                    'Businesses',
                    'Training Providers',
                    'Community Organisations',
                    'Volunteers',
                    'Media',
                  ].map((type) => (
                    <span
                      key={type}
                      className="px-3 py-1.5 rounded-md border border-dcs-green/25 font-body text-xs text-cream/60"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quick links */}
              <div className="grid grid-cols-2 gap-3">
                <Link href="/sponsorship" className="flex items-center justify-between p-4 rounded-lg bg-charcoal-mid border border-dcs-green/20 hover:border-prison-orange/30 transition-all duration-200 group">
                  <span className="font-heading font-bold text-sm text-cream group-hover:text-prison-orange transition-colors duration-200">Sponsorship</span>
                  <FiArrowRight className="text-cream/30 group-hover:text-prison-orange transition-colors duration-200" />
                </Link>
                <Link href="/get-involved" className="flex items-center justify-between p-4 rounded-lg bg-charcoal-mid border border-dcs-green/20 hover:border-prison-orange/30 transition-all duration-200 group">
                  <span className="font-heading font-bold text-sm text-cream group-hover:text-prison-orange transition-colors duration-200">Get Involved</span>
                  <FiArrowRight className="text-cream/30 group-hover:text-prison-orange transition-colors duration-200" />
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Support CTA */}
      <section className="py-24 px-8 sm:px-12 bg-dcs-green text-center">
        <FadeIn>
          <h2 className="font-heading font-black text-4xl text-cream mb-6">Support ROTSTAR Today</h2>
          <p className="font-body text-cream/80 mb-10 max-w-3xl mx-auto leading-relaxed">
            Together we can transform Correctional Centres into positive learning environments where offenders are
            rehabilitated through Sports, Training and Recreation, equipped with accredited skills, and empowered
            to become productive, responsible and law-abiding members of society.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/get-involved" className="inline-flex items-center gap-3 px-8 py-4 bg-prison-orange hover:bg-prison-orange-light text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200 hover:shadow-[0_0_30px_rgba(212,90,0,0.5)]">
              Donate Now <FiArrowRight size={16} />
            </Link>
            <Link href="/sponsorship" className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border-2 border-cream/30 hover:border-cream/70 hover:bg-cream/5 text-cream font-heading font-black text-sm tracking-widest uppercase rounded-lg transition-all duration-200">
              Become a Sponsor <FiArrowRight size={16} />
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* Address visual */}
      <section className="h-56 bg-dcs-green-dark relative overflow-hidden border-t border-dcs-green/30">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <FiMapPin className="text-prison-orange mx-auto mb-3" size={36} />
            <p className="font-heading font-bold text-cream text-lg">4th Avenue, Malvern, Queensburgh</p>
            <p className="font-body text-cream/50 text-sm">KwaZulu-Natal, 4055 · South Africa</p>
          </div>
        </div>
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, #1C4220 0px, #1C4220 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, #1C4220 0px, #1C4220 1px, transparent 1px, transparent 40px)'
        }} />
      </section>
    </>
  )
}
