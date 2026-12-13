import type { Metadata } from 'next'

import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export const metadata: Metadata = {
  title: 'Privacy Notice | DORIS',
  description: 'How DORIS uses optional website analytics and how to manage your consent.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-6 pb-16 pt-28 lg:px-8">
        <h1 className="text-4xl font-bold text-secondary lg:text-5xl">Privacy Notice</h1>
        <div className="mt-6 space-y-4 leading-relaxed">
          <p>
            If you choose <strong>Allow Analytics</strong>, DORIS uses Google Analytics 4 and Vercel
            Web Analytics to understand which pages visitors use and how they find the website. This
            can include page visits, approved traffic-source or campaign information, and which contact
            option was selected (for example WhatsApp, phone or email), together with the district
            chosen in the enquiry form. Google Analytics may store analytics cookies.
          </p>
          <p>
            Our analytics configuration excludes your name, phone number, town and message, and the
            contents of contact links. Advertising consent remains off.
          </p>
          <p>
            You can choose <strong>Decline</strong> or change your choice at any time using{' '}
            <strong>Analytics preferences</strong>. Withdrawing consent stops analytics and removes
            the Google Analytics cookies used by this site.
          </p>
          <section aria-labelledby="google-reviews-privacy" className="space-y-4 pt-4">
            <h2 id="google-reviews-privacy" className="text-2xl font-bold text-secondary">Google Reviews and privacy</h2>
            <p>
              DORIS displays its overall business rating and selected public reviews from Google Maps.
              Google selects the order. A review may display its wording, rating, date, and the reviewer’s
              publicly displayed name, profile link, and photo. Review cards link to their original review on Google Maps.
            </p>
            <p>
              Our server requests this information from Google Maps Platform. If a reviewer photo is displayed,
              your browser may retrieve it from Google. Opening a review, reviewer profile, or review submission link
              takes you to Google, where{' '}
              <a href="https://policies.google.com/privacy" className="underline">Google’s Privacy Policy</a> applies.
            </p>
            <p>
              DORIS serves the website through Vercel and uses Upstash Redis to enforce request limits for this feature.
              The Redis counter contains usage totals and randomly generated attempt identifiers. It does not contain
              review content, reviewer profiles, visitor details, or enquiry information. DORIS does not permanently
              store the rating, review content, or reviewer photos. The review information is requested when a visitor
              chooses to view it.
            </p>
            <p>Vercel processes browser and request signals to help protect the Google reviews endpoint from automated abuse.</p>
            <p>
              Viewing the Google reviews section does not require enabling DORIS website analytics. DORIS does not send
              reviewer profile information, review text, or enquiry details to website analytics.
            </p>
          </section>
          <section aria-labelledby="google-reviews-terms" className="space-y-4 pt-4">
            <h2 id="google-reviews-terms" className="scroll-mt-24 text-2xl font-bold text-secondary">
              Google Reviews Terms of Use
            </h2>
            <p>
              This website displays public Google Maps ratings and reviews about the DORIS business. Reviewers express
              their own views. The overall business rating does not rate an individual tank or guarantee any product outcome.
              Current reviews and any changes to them can be viewed on Google Maps.
            </p>
            <p>
              Google Maps features and content on this website are subject to the applicable{' '}
              <a href="https://policies.google.com/terms" className="underline">Google Terms of Service</a> and{' '}
              <a href="https://maps.google.com/help/terms_maps/" className="underline">Google Maps Additional Terms of Service</a>.
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
