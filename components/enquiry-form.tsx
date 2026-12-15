'use client'

import { useState } from 'react'

import { isEnquiryDistrict, type ContactPlacement, type EnquiryDistrict } from '@/lib/analytics'
import { dorisContact } from '@/lib/product-structured-data'

const districtOptions: { value: EnquiryDistrict, label: string }[] = [
  { value: 'malappuram', label: 'Malappuram' },
  { value: 'kozhikode', label: 'Kozhikode' },
  { value: 'kannur', label: 'Kannur' },
  { value: 'kasaragod', label: 'Kasaragod' },
  { value: 'other_kerala', label: 'Other district in Kerala' },
  { value: 'outside_kerala', label: 'Outside Kerala' },
]

/**
 * The WhatsApp enquiry form, shared by the homepage (placement contact_form) and the
 * GEO-044 district pages (placement district_cta, with the district pre-selected).
 */
export function EnquiryForm({
  placement,
  defaultDistrict,
}: {
  placement: Extract<ContactPlacement, 'contact_form' | 'district_cta'>
  defaultDistrict?: EnquiryDistrict
}) {
  const [enquiryName, setEnquiryName] = useState('')
  const [enquiryPhone, setEnquiryPhone] = useState('')
  const [enquiryDistrict, setEnquiryDistrict] = useState<string>(defaultDistrict ?? '')
  const [enquiryPlace, setEnquiryPlace] = useState('')
  const [enquiryMessage, setEnquiryMessage] = useState('')
  const [enquiryStatus, setEnquiryStatus] = useState<'idle' | 'error' | 'sent'>(
    'idle'
  )

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setEnquiryStatus('idle')

    const name = enquiryName.trim()
    const place = enquiryPlace.trim()
    const phone = enquiryPhone.trim()
    const message = enquiryMessage.trim()
    const district = enquiryDistrict

    if (!name || !isEnquiryDistrict(district) || !place || phone.replace(/\D/g, '').length < 10) {
      setEnquiryStatus('error')
      return
    }

    // The details go only into the WhatsApp message to DORIS: never into analytics or the page URL.
    // Analytics receives only the allow-listed district value chosen below, never the typed town.
    const districtLabel = districtOptions.find(({ value }) => value === district)?.label ?? district
    const text = [
      'Hi DORIS, I would like to enquire about a tank.',
      '',
      `Name: ${name}`,
      `Town: ${place}`,
      `District: ${districtLabel}`,
      `Phone: ${phone}`,
      ...(message ? ['', `Requirement: ${message}`] : []),
    ].join('\n')
    const whatsappUrl = `https://wa.me/${dorisContact.phoneE164.replace('+', '')}?text=${encodeURIComponent(text)}`
    // GEO-037: means "WhatsApp opened with an enquiry". The site cannot confirm the visitor pressed send.
    // The consent component pushes it only with analytics consent, and only these fixed values.
    window.dispatchEvent(new CustomEvent('doris:contact', {
      detail: { method: 'whatsapp_form', placement, district },
    }))
    const opened = window.open(whatsappUrl, '_blank')
    if (opened) {
      opened.opener = null
    } else {
      window.location.href = whatsappUrl
    }
    setEnquiryStatus('sent')
  }

  return (
    <form
      onSubmit={handleEnquirySubmit}
      className="mx-auto max-w-2xl text-left bg-white/10 border border-white/20 rounded-3xl p-6 md:p-8 backdrop-blur"
    >
      <div className="grid md:grid-cols-2 gap-4">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-white/90">Name</span>
          <input
            value={enquiryName}
            onChange={(e) => setEnquiryName(e.target.value)}
            placeholder="Your name"
            className="w-full px-4 py-3 rounded-xl bg-white text-secondary placeholder:text-gray-500 border border-white/30 focus:outline-none focus:ring-4 focus:ring-white/25"
            autoComplete="name"
            required
          />
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-white/90">Phone</span>
          <input
            value={enquiryPhone}
            onChange={(e) => setEnquiryPhone(e.target.value)}
            placeholder="Phone number"
            className="w-full px-4 py-3 rounded-xl bg-white text-secondary placeholder:text-gray-500 border border-white/30 focus:outline-none focus:ring-4 focus:ring-white/25"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
          />
        </label>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mt-4">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-white/90">District</span>
          <select
            name="district"
            value={enquiryDistrict}
            onChange={(e) => setEnquiryDistrict(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-white text-secondary border border-white/30 focus:outline-none focus:ring-4 focus:ring-white/25"
            required
          >
            <option value="" disabled>Select your district</option>
            {districtOptions.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>

        <label className="space-y-2">
          <span className="text-sm font-semibold text-white/90">Town or area</span>
          <input
            value={enquiryPlace}
            onChange={(e) => setEnquiryPlace(e.target.value)}
            placeholder="Your town or area"
            className="w-full px-4 py-3 rounded-xl bg-white text-secondary placeholder:text-gray-500 border border-white/30 focus:outline-none focus:ring-4 focus:ring-white/25"
            autoComplete="address-level2"
            required
          />
        </label>
      </div>

      <label className="space-y-2 block mt-4">
        <span className="text-sm font-semibold text-white/90">
          Requirement <span className="font-normal text-white/70">(optional)</span>
        </span>
        <textarea
          value={enquiryMessage}
          onChange={(e) => setEnquiryMessage(e.target.value)}
          placeholder="Tell us the capacity, installation (overhead/underground) and any preferences…"
          className="w-full px-4 py-3 rounded-xl bg-white text-secondary placeholder:text-gray-500 border border-white/30 focus:outline-none focus:ring-4 focus:ring-white/25 min-h-[120px] resize-y"
        />
      </label>

      <div aria-live="polite">
        {enquiryStatus === 'error' && (
          <p className="mt-3 text-sm text-white/90">
            Please fill in your name, district, town and a phone number with at least 10 digits.
          </p>
        )}
        {enquiryStatus === 'sent' && (
          <p className="mt-3 text-sm text-white/90">
            WhatsApp should now open with your enquiry. Tap send in WhatsApp to deliver it to DORIS.
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
        <button
          type="submit"
          className="px-8 py-4 bg-white text-primary rounded-full font-semibold hover:bg-gray-100 transition-all hover:shadow-lg hover:scale-[1.02] active:scale-[0.99]"
        >
          Send on WhatsApp
        </button>
        <p className="text-sm text-white/80">
          Or email{' '}
          <a
            data-doris-contact="email" data-doris-placement={placement}
            href="mailto:info@dorisglobal.com"
            className="underline underline-offset-4 hover:text-white"
          >
            info@dorisglobal.com
          </a>
        </p>
      </div>
    </form>
  )
}
