'use client'

import { Analytics, type BeforeSendEvent } from '@vercel/analytics/next'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'

import {
  analyticsOrigin,
  dorisGa4Id,
  getApprovedReferrer,
  getContactEventPayload,
  getLandingAttribution,
} from '@/lib/analytics'

type Consent = 'granted' | 'declined'
type Pages = Readonly<Record<string, string>>

const consentKey = 'doris.analytics-consent'
const consentEvent = 'doris:analytics-consent'
const gaDisabledKey = `ga-disable-${dorisGa4Id}` as const
const gtmScriptId = 'doris-gtm'
const contactEvent = 'doris:contact'

type AnalyticsWindow = Window & {
  dataLayer?: Record<string, unknown>[]
  [gaDisabledKey]?: boolean
}

let unsavedConsent: Consent | undefined
let pausedGoogleAnalytics = false

function readConsent(): Consent | null {
  if (unsavedConsent) return unsavedConsent

  try {
    const consent = window.localStorage.getItem(consentKey)
    return consent === 'granted' || consent === 'declined' ? consent : null
  } catch {
    return null
  }
}

function subscribeToConsent(onChange: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === consentKey || event.key === null) {
      unsavedConsent = undefined
      onChange()
    }
  }

  window.addEventListener('storage', onStorage)
  window.addEventListener(consentEvent, onChange)
  return () => {
    window.removeEventListener('storage', onStorage)
    window.removeEventListener(consentEvent, onChange)
  }
}

function saveConsent(consent: Consent) {
  try {
    window.localStorage.setItem(consentKey, consent)
    unsavedConsent = undefined
  } catch {
    unsavedConsent = consent
    if (consent === 'declined') {
      try {
        window.localStorage.removeItem(consentKey)
      } catch {
        // The choice still applies to this document when storage is unavailable.
      }
    }
  }
  window.dispatchEvent(new Event(consentEvent))
}

function pauseGoogleAnalytics() {
  const analyticsWindow = window as AnalyticsWindow
  analyticsWindow[gaDisabledKey] = true
  pausedGoogleAnalytics = true
}

function clearGa4Cookies() {
  const domains = ['']
  const hostname = window.location.hostname
  if (hostname === 'dorisglobal.com' || hostname.endsWith('.dorisglobal.com')) {
    domains.push(`; Domain=${hostname}`, '; Domain=dorisglobal.com')
  }

  for (const name of ['_ga', `_ga_${dorisGa4Id.slice(2)}`]) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax${domain}`
    }
  }
}

function canTrackWithVercel(pages: Pages) {
  if (window.location.search || !Object.hasOwn(pages, window.location.pathname)) return false

  const referrer = document.referrer
  if (!referrer || getApprovedReferrer(referrer)?.url === referrer) return true

  // The SDK sends its own referrer separately from the URL passed to beforeSend.
  return referrer.startsWith(`${window.location.origin}/`)
    && Object.hasOwn(pages, referrer.slice(window.location.origin.length))
}

export function AnalyticsConsent({
  gtmId,
  pages,
  productSlugs,
  guideSlugs,
  districtSlugs,
  vercelAnalytics,
}: {
  gtmId?: string
  pages: Pages
  productSlugs: readonly string[]
  guideSlugs: readonly string[]
  districtSlugs: readonly string[]
  vercelAnalytics: boolean
}) {
  const consent = useSyncExternalStore(subscribeToConsent, readConsent, () => undefined)
  const pathname = usePathname()
  const [preferencesOpen, setPreferencesOpen] = useState<boolean>()
  const preferencesButton = useRef<HTMLButtonElement>(null)
  const landing = useRef<ReturnType<typeof getLandingAttribution>>(null)
  const lastPath = useRef<string>(null)
  const hadConsent = useRef(false)

  useEffect(() => {
    if (consent === 'granted') {
      if (pausedGoogleAnalytics) {
        const analyticsWindow = window as AnalyticsWindow
        delete analyticsWindow[gaDisabledKey]
        pausedGoogleAnalytics = false
      }
      hadConsent.current = true
    } else if (hadConsent.current) {
      hadConsent.current = false
      pauseGoogleAnalytics()
      clearGa4Cookies()
      if (!unsavedConsent) window.location.reload()
    }
  }, [consent])

  useEffect(() => {
    const attribution = landing.current ??= getLandingAttribution(window.location.search, document.referrer)
    if (consent !== 'granted' || !gtmId || !pathname || lastPath.current === pathname) return

    const previousPath = lastPath.current
    lastPath.current = pathname
    if (!Object.hasOwn(pages, pathname)) return

    const previousPage = previousPath && Object.hasOwn(pages, previousPath)
      ? `${analyticsOrigin}${previousPath}`
      : ''
    const context = {
      doris_page_location: `${analyticsOrigin}${pathname}`,
      doris_page_title: pages[pathname],
      doris_page_referrer: previousPath === null ? attribution.doris_page_referrer : previousPage,
    }
    const analyticsWindow = window as AnalyticsWindow
    const dataLayer = analyticsWindow.dataLayer ??= []

    if (!document.getElementById(gtmScriptId)) {
      dataLayer.push(
        { ...attribution, ...context, doris_analytics_consent: 'granted' },
        { 'gtm.start': Date.now(), event: 'gtm.js' },
      )
      const script = document.createElement('script')
      script.id = gtmScriptId
      script.async = true
      script.referrerPolicy = 'no-referrer'
      script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`
      document.head.appendChild(script)
    }

    dataLayer.push({ ...context, event: 'doris_page_view' })
  }, [consent, gtmId, pages, pathname])

  useEffect(() => {
    if (!gtmId) return

    // GEO-037: same gate as doris_page_view. Only fixed allow-listed values are pushed; the
    // payload never includes hrefs, link text, form text or URLs, and navigation is never delayed.
    function pushContact(detail: { method?: unknown, placement?: unknown, district?: unknown }) {
      if (readConsent() !== 'granted' || !document.getElementById(gtmScriptId)) return

      const payload = getContactEventPayload(detail, window.location.pathname, productSlugs, guideSlugs, districtSlugs)
      if (!payload) return

      const analyticsWindow = window as AnalyticsWindow
      const dataLayer = analyticsWindow.dataLayer ??= []
      dataLayer.push(payload)
    }

    function onClick(event: MouseEvent) {
      const link = event.target instanceof Element ? event.target.closest('a[data-doris-contact]') : null
      if (!(link instanceof HTMLElement)) return

      pushContact({ method: link.dataset.dorisContact, placement: link.dataset.dorisPlacement })
    }

    function onContact(event: Event) {
      const detail = event instanceof CustomEvent && typeof event.detail === 'object' && event.detail
        ? event.detail as Record<string, unknown>
        : {}
      pushContact({ method: detail.method, placement: detail.placement, district: detail.district })
    }

    document.addEventListener('click', onClick, true)
    window.addEventListener(contactEvent, onContact)
    return () => {
      document.removeEventListener('click', onClick, true)
      window.removeEventListener(contactEvent, onContact)
    }
  }, [gtmId, productSlugs, guideSlugs, districtSlugs])

  const filterVercelPageView = useCallback((event: BeforeSendEvent): BeforeSendEvent | null => {
    if (event.type !== 'pageview' || readConsent() !== 'granted' || !canTrackWithVercel(pages)) return null

    const url = new URL(event.url, window.location.origin)
    if (url.origin !== window.location.origin || !Object.hasOwn(pages, url.pathname)) return null

    return { type: 'pageview', url: `${url.origin}${url.pathname}` }
  }, [pages])

  function chooseConsent(choice: Consent) {
    if (choice === 'declined') {
      if (consent === 'granted') pauseGoogleAnalytics()
      clearGa4Cookies()
    }
    saveConsent(choice)
    setPreferencesOpen(false)
    preferencesButton.current?.focus()
  }

  if (consent === undefined) return null

  const showPreferences = preferencesOpen ?? consent === null

  return (
    <>
      {consent === 'granted' && vercelAnalytics && canTrackWithVercel(pages) && (
        <Analytics beforeSend={filterVercelPageView} />
      )}
      <div className="fixed bottom-4 left-4 z-40 flex max-w-[calc(100vw-6rem)] flex-col items-start gap-2 md:bottom-6 md:left-6">
        {showPreferences && (
          <section
            aria-labelledby="analytics-preferences-title"
            id="analytics-preferences"
            className="w-80 max-w-full rounded-xl border border-gray-300 bg-white p-4 text-gray-900 shadow-lg"
          >
            <h2 id="analytics-preferences-title" className="font-semibold">Analytics preferences</h2>
            <p className="mt-1 text-sm">
              DORIS uses optional analytics to understand website visits and improve the site. You can change your choice at any time.
            </p>
            <Link
              href="/privacy"
              className="mt-2 inline-block text-sm underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Privacy Notice
            </Link>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => chooseConsent('granted')}
                className="rounded-md border border-gray-400 px-3 py-2 text-sm font-medium hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                Allow Analytics
              </button>
              <button
                type="button"
                onClick={() => chooseConsent('declined')}
                className="rounded-md border border-gray-400 px-3 py-2 text-sm font-medium hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                Decline
              </button>
            </div>
          </section>
        )}
        <button
          ref={preferencesButton}
          type="button"
          aria-expanded={showPreferences}
          aria-controls={showPreferences ? 'analytics-preferences' : undefined}
          onClick={() => setPreferencesOpen(!showPreferences)}
          className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-900 shadow-sm hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          Analytics preferences
        </button>
      </div>
    </>
  )
}
