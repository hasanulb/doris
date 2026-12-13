import type { GoogleReviews } from './google-reviews'

export const localReviewSample: GoogleReviews = {
  rating: 4.8,
  count: 42,
  attributions: [],
  reviews: [5, 4, 5, 5, 4].map((rating, index) => ({
    rating,
    text: 'Sample text for checking the review layout and carousel. This is not a customer testimonial.',
    source: '',
    author: { name: `Preview sample ${index + 1}` },
  })),
}
