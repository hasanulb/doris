import { PhoneCall } from 'lucide-react'

type CallFloatProps = {
  phoneNumberE164?: string
  displayNumber?: string
  className?: string
}

export function CallFloat({
  phoneNumberE164 = '+919562845000',
  displayNumber = 'Call',
  className = '',
}: CallFloatProps) {
  return (
    <a
      data-doris-contact="phone" data-doris-placement="floating"
      href={`tel:${phoneNumberE164}`}
      className={`inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg transition hover:scale-105 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/35 ${className}`}
      aria-label={`Call ${phoneNumberE164}`}
      title={`Call ${phoneNumberE164}`}
    >
      <PhoneCall className="h-7 w-7" aria-hidden="true" />
      <span className="sr-only">{displayNumber}</span>
    </a>
  )
}
