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
            can include page visits and approved traffic-source or campaign information. Google
            Analytics may store analytics cookies.
          </p>
          <p>
            Our analytics configuration excludes information entered in enquiry forms and contact-link
            values. Advertising consent remains off.
          </p>
          <p>
            You can choose <strong>Decline</strong> or change your choice at any time using{' '}
            <strong>Analytics preferences</strong>. Withdrawing consent stops analytics and removes
            the Google Analytics cookies used by this site.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
