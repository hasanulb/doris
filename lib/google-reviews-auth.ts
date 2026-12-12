const placesScope = 'https://www.googleapis.com/auth/maps-platform.places.details'

export function getGoogleReviewsIdentity(env: NodeJS.ProcessEnv) {
  const provider = env.GOOGLE_REVIEWS_WIF_PROVIDER
  const account = env.GOOGLE_REVIEWS_SERVICE_ACCOUNT
  const project = env.GOOGLE_REVIEWS_QUOTA_PROJECT
  if (provider !== 'projects/411057803533/locations/global/workloadIdentityPools/doris-vercel/providers/vercel-production' ||
    project !== 'doris-website-reviews' || account !== 'doris-website-reviews@doris-website-reviews.iam.gserviceaccount.com') return null
  return { provider, account, project }
}

export async function exchangeGoogleReviewsToken(
  identity: NonNullable<ReturnType<typeof getGoogleReviewsIdentity>>,
  oidcToken: string,
  fetcher: typeof fetch,
  signal: AbortSignal,
): Promise<string | null> {
  const exchange = await fetcher('https://sts.googleapis.com/v1/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      audience: `//iam.googleapis.com/${identity.provider}`,
      grant_type: 'urn:ietf:params:oauth:grant-type:token-exchange',
      requested_token_type: 'urn:ietf:params:oauth:token-type:access_token',
      scope: 'https://www.googleapis.com/auth/cloud-platform',
      subject_token_type: 'urn:ietf:params:oauth:token-type:jwt',
      subject_token: oidcToken,
    }),
    cache: 'no-store',
    redirect: 'error',
    signal,
  })
  if (!exchange.ok) return null
  const federated = await exchange.json()
  if (typeof federated?.access_token !== 'string' || !federated.access_token) return null
  const impersonation = await fetcher(
    `https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/${identity.account}:generateAccessToken`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${federated.access_token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ scope: [placesScope], lifetime: '600s' }),
      cache: 'no-store',
      redirect: 'error',
      signal,
    },
  )
  if (!impersonation.ok) return null
  const credentials = await impersonation.json()
  return typeof credentials?.accessToken === 'string' && credentials.accessToken ? credentials.accessToken : null
}
