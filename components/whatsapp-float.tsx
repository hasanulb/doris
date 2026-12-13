type WhatsAppFloatProps = {
  phoneNumberE164?: string
  message?: string
  className?: string
}

export function WhatsAppFloat({
  phoneNumberE164 = '919562845000',
  message = 'Hi! I would like to enquire about DORIS water tanks.',
  className = '',
}: WhatsAppFloatProps) {
  const url = `https://wa.me/${phoneNumberE164}?text=${encodeURIComponent(message)}`

  return (
    <a
      data-doris-contact="whatsapp_chat" data-doris-placement="floating"
      href={url}
      target="_blank"
      rel="noreferrer noopener"
      className={`inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 ${className}`}
      aria-label="Chat on WhatsApp"
      title="Chat on WhatsApp"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-7 w-7"
        aria-hidden="true"
        focusable="false"
      >
        <path
          fill="currentColor"
          d="M19.11 17.2c-.27-.13-1.6-.79-1.85-.88-.25-.09-.43-.13-.6.13-.18.27-.69.88-.85 1.06-.16.18-.31.2-.58.07-.27-.13-1.14-.42-2.17-1.33-.8-.71-1.34-1.59-1.5-1.85-.16-.27-.02-.41.12-.54.12-.12.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.6-1.45-.82-1.99-.22-.53-.44-.46-.6-.47h-.51c-.18 0-.47.07-.71.34-.25.27-.93.91-.93 2.22 0 1.3.95 2.56 1.08 2.74.13.18 1.87 2.86 4.54 4.01.64.28 1.14.44 1.53.56.64.2 1.22.17 1.68.1.51-.08 1.6-.65 1.83-1.27.23-.62.23-1.15.16-1.27-.07-.12-.25-.2-.51-.34ZM16 3C8.83 3 3 8.83 3 16c0 2.28.59 4.5 1.72 6.47L3 29l6.7-1.67A12.95 12.95 0 0 0 16 29c7.17 0 13-5.83 13-13S23.17 3 16 3Zm0 23.5c-2.08 0-4.12-.55-5.9-1.6l-.42-.25-3.97.99 1.06-3.86-.27-.44A10.45 10.45 0 0 1 5.5 16C5.5 10.21 10.21 5.5 16 5.5S26.5 10.21 26.5 16 21.79 26.5 16 26.5Z"
        />
      </svg>
      <span className="sr-only">Chat on WhatsApp</span>
    </a>
  )
}