'use client'

import Image from 'next/image'
import { ChevronLeft, ChevronRight, Star, UserRound } from 'lucide-react'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'

import type { GoogleReview, GoogleReviews, GoogleReviewsConfig, ReviewMode } from '@/lib/google-reviews'

export function useGoogleReviews(enabled: boolean, mode: ReviewMode, sample?: GoogleReviews) {
  const request = useRef<AbortController>(null)
  const [data, setData] = useState<GoogleReviews | null>(null)
  const [status, setStatus] = useState<'ready' | 'loading' | 'loaded' | 'unavailable'>('ready')

  useEffect(() => () => request.current?.abort(), [])

  async function load() {
    if (!enabled || request.current) return
    if (sample) {
      setData(sample)
      setStatus('loaded')
      return
    }
    const controller = new AbortController()
    request.current = controller
    setStatus('loading')
    try {
      const response = await fetch(`/api/google-reviews?mode=${mode}`, {
        method: 'POST', cache: 'no-store', signal: controller.signal,
      })
      const result = response.ok ? await response.json() : null
      if (controller.signal.aborted) return
      setData(result?.data ?? null)
      setStatus(result?.data ? 'loaded' : 'unavailable')
    } catch {
      if (!controller.signal.aborted) setStatus('unavailable')
    }
  }

  return { data, status, load }
}

const linkStyle = 'font-semibold underline underline-offset-4 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4'

function Stars({ rating }: { rating: number }) {
  return (
    <span aria-hidden="true" className="inline-flex shrink-0 gap-0.5 text-amber-600">
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} className="relative block size-4">
          <Star className="size-4" />
          <span className="absolute inset-y-0 left-0 overflow-hidden" style={{
            width: `${100 * Math.min(1, Math.max(0, rating - index))}%`,
          }}>
            <Star className="size-4 max-w-none fill-current" />
          </span>
        </span>
      ))}
    </span>
  )
}

function Attribution({ data }: { data: GoogleReviews }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-1.5 text-sm">
      <span className="inline-flex rounded bg-white px-[10px] pb-[5px] pt-[10px]">
        <Image src="/google-maps-attribution.svg" width={98} height={18} alt="Google Maps" />
      </span>
      {data.attributions.map(({ name, url }) => (
        <span key={name}>
          {' · '}
          {url ? <a href={url} className={linkStyle} rel="noreferrer">{name}</a> : name}
        </span>
      ))}
    </span>
  )
}

export function GoogleRating({ data, reviewsUrl, light = false, showLink = true, centered = false }: {
  data: GoogleReviews | null
  reviewsUrl: string
  light?: boolean
  showLink?: boolean
  centered?: boolean
}) {
  return (
    <div className={`flex min-h-7 flex-wrap items-center gap-x-3 gap-y-1 text-sm ${centered ? 'justify-center' : ''} ${light ? 'text-white' : 'text-secondary'}`}>
      {data && (
        <>
          <Attribution data={data} />
          <span>Overall DORIS business rating</span>
          <Stars rating={data.rating} />
          <strong>{data.rating.toFixed(1)} out of 5</strong>
          <span>({data.count.toLocaleString('en-IN')} reviews)</span>
        </>
      )}
      {showLink && <a data-doris-contact="google_reviews" data-doris-placement="reviews" href={reviewsUrl} className={linkStyle} rel="noreferrer">View our Google reviews</a>}
    </div>
  )
}

export function ProductGoogleRating({ config }: { config: GoogleReviewsConfig }) {
  const reviews = useGoogleReviews(config.enabled, 'rating')
  return (
    <div>
      <GoogleRating data={reviews.data} reviewsUrl={config.reviewsUrl} />
      {config.enabled && <LoadGoogleReviews reviews={reviews} label="Show Google rating" />}
    </div>
  )
}

export function LoadGoogleReviews({ reviews, label }: {
  reviews: ReturnType<typeof useGoogleReviews>
  label: string
}) {
  return (
    <div className="text-sm">
      <button type="button" className={linkStyle} disabled={reviews.status !== 'ready'} onClick={reviews.load}>
        {reviews.status === 'loaded' ? 'Google data loaded' : label}
      </button>
      <span role="status">
        {reviews.status === 'loading' && ' Loading from Google Maps…'}
        {reviews.status === 'unavailable' && ' Data is unavailable here. Open Google Maps to view reviews.'}
      </span>
    </div>
  )
}

function ReviewCard({ review }: { review: GoogleReview }) {
  const id = useId()
  const [expanded, setExpanded] = useState(false)
  const text = review.text ?? ''
  const long = text.length > 240
  return (
    <article className="relative box-border flex w-full shrink-0 snap-start flex-col rounded-xl border border-primary/15 bg-white p-5 text-secondary md:w-[calc((100%_-_1rem)/2)] lg:w-[calc((100%_-_2rem)/3)]">
      <div className="flex items-center gap-3">
        {review.author.avatar ? (
          <Image src={review.author.avatar} alt="" width={36} height={36} unoptimized
            referrerPolicy="no-referrer" className="size-9 shrink-0 rounded-full" />
        ) : (
          <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary/10">
            <UserRound className="size-4" />
          </span>
        )}
        <div className="min-w-0">
          <p className="font-semibold [overflow-wrap:anywhere]">
            {review.author.profile ?
              <a href={review.author.profile} className={linkStyle} rel="noreferrer">{review.author.name}</a> :
              review.author.name}
          </p>
          {review.date && <time dateTime={review.date} className="text-sm text-gray-600">
            {new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'Asia/Kolkata' }).format(new Date(review.date))}
          </time>}
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-sm">
        <Stars rating={review.rating} />
        <span className="sr-only">{review.rating} out of 5</span>
      </div>
      {text && (
        <div className="mt-3">
          <p
            id={id}
            lang={review.language}
            dir="auto"
            className={`whitespace-pre-wrap text-sm leading-7 text-gray-700 [overflow-wrap:anywhere] [:lang(ml)]:[font-family:'Noto_Sans_Malayalam','Malayalam_Sangam_MN','Nirmala_UI',sans-serif] ${long && !expanded ? 'line-clamp-4' : ''}`}
          >
            {text}
          </p>
          {long && <button type="button" className={`mt-2 text-sm ${linkStyle}`} aria-controls={id}
            aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Show less' : 'Read more'}
          </button>}
        </div>
      )}
      {review.source && <a href={review.source} rel="noreferrer" className={`mt-auto self-start pt-4 text-sm ${linkStyle}`}>
        Read on Google Maps<span className="sr-only">, review by {review.author.name}</span>
      </a>}
    </article>
  )
}

export function GoogleReviewSection({ data, config, children, headingArtwork }: {
  data: GoogleReviews | null
  config: GoogleReviewsConfig
  children?: ReactNode
  headingArtwork?: ReactNode
}) {
  const row = useRef<HTMLDivElement>(null)
  const rowId = useId()
  const reviewCount = data?.reviews.length ?? 0
  const [position, setPosition] = useState({ previous: false, next: false })

  useEffect(() => {
    const container = row.current
    if (!container) return
    const update = () => setPosition({
      previous: container.scrollLeft > 2,
      next: container.scrollLeft + container.clientWidth < container.scrollWidth - 2,
    })
    const observer = new ResizeObserver(update)
    observer.observe(container)
    container.addEventListener('scroll', update, { passive: true })
    return () => {
      observer.disconnect()
      container.removeEventListener('scroll', update)
    }
  }, [reviewCount])

  function move(direction: -1 | 1) {
    const container = row.current
    const first = container?.firstElementChild
    const second = first?.nextElementSibling
    if (container && first && second) {
      const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left
      container.scrollBy({ left: direction * step })
    }
  }

  return (
    <section className="px-4 py-12 sm:px-6 lg:py-16" aria-labelledby="google-reviews-heading">
      <div className="mx-auto max-w-7xl rounded-2xl border border-secondary/15 bg-[#f5f8f8] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="relative">
          {headingArtwork}
          <h2 id="google-reviews-heading" className="text-center text-3xl font-bold text-secondary lg:text-4xl">
            Trusted by our customers
          </h2>
          <p className="mb-4 mt-3 text-center text-gray-700">Discover what customers say about their experience with DORIS.</p>
        </div>
        {data && <GoogleRating data={data} reviewsUrl={config.reviewsUrl} showLink={false} centered />}
        {children && <div className="mt-3 text-center">{children}</div>}
        {!!data?.reviews.length && (
          <>
            <div id={rowId} ref={row} className="mt-6 flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto pb-2">
              {data.reviews.map((review, index) => <ReviewCard key={`${review.source}:${index}`} review={review} />)}
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
              <p className="text-sm text-gray-600">Shown in Google’s relevance order.</p>
              {(position.previous || position.next) && (
                <div className="flex gap-2">
                  <button type="button" aria-label="Previous reviews" aria-controls={rowId}
                    disabled={!position.previous} onClick={() => move(-1)}
                    className="rounded-full border bg-white p-2 text-secondary disabled:opacity-40">
                    <ChevronLeft aria-hidden="true" className="size-5" />
                  </button>
                  <button type="button" aria-label="Next reviews" aria-controls={rowId}
                    disabled={!position.next} onClick={() => move(1)}
                    className="rounded-full border bg-white p-2 text-secondary disabled:opacity-40">
                    <ChevronRight aria-hidden="true" className="size-5" />
                  </button>
                </div>
              )}
            </div>
            <a href="https://support.google.com/contributionpolicy/answer/7400114" rel="noreferrer"
              className={`mx-auto mt-3 block w-fit text-sm text-secondary ${linkStyle}`}>
              Google Maps review policy
            </a>
          </>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a data-doris-contact="google_reviews" data-doris-placement="reviews" href={config.reviewsUrl} rel="noreferrer" className="rounded-lg bg-secondary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary">
            Read all Google reviews
          </a>
          {config.writeUrl && (
            <a data-doris-contact="google_write_review" data-doris-placement="reviews" href={config.writeUrl} rel="noreferrer" className="rounded-lg border border-secondary/30 bg-transparent px-5 py-2.5 text-sm font-semibold text-secondary hover:border-primary">
              Share your experience
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
