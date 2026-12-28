import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'

// GEO-067: the /septic-tanks page, the septic product page titles and the district septic sections.
// Compile the data first:
// node node_modules/typescript/bin/tsc lib/septic-tanks.ts lib/products.ts --module commonjs --target ES2022 --outDir $env:GEO067_TEST_BUILD --skipLibCheck --strict
// (lib/districts.ts and lib/price-list.ts compile with it through the imports.)
// After `npm run build`, the checks also run on the built pages.
const compiled = process.env.GEO067_TEST_BUILD
const load = async (name) => (await import(pathToFileURL(join(compiled, `${name}.js`)).href)).default
const { septicHub, districtSepticSentence, septicHubLinkText } = await load('septic-tanks')
const { septicPrices } = await load('price-list')
const { districts } = await load('districts')
const { products } = await load('products')

const rupee = (n) => `₹${String(n).replace(/\B(?=(\d{3})+$)/, ',')}`
const strings = (value) =>
  typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(strings) : []
const hubText = strings({ ...septicHub, path: '', guideSlugs: [], series: septicHub.series.map((line) => Object.fromEntries(Object.entries(line).filter(([key]) => key !== 'slug'))) })

// The ticket's section C table, written out independently of lib/price-list.ts.
const ticketPrices = [
  ['D Series D3', '15–20', '₹15,800'],
  ['D Series D2', '25–35', '₹18,700'],
  ['D Series D1', '35–45', '₹22,300'],
  ['UG Series UGS 1', '25–30', '₹17,500'],
  ['UG Series UGS 2', '35–45', '₹23,500'],
  ['UG Series UGS 3', '55–65', '₹27,700'],
  ['UG Series UGS 4', '70–80', '₹36,500'],
]

const priceLines = [
  'Prices include GST. Installation and excavation are not included.',
  'Septic tanks come with their lids and inlet and outlet fittings.',
  'These are DORIS factory prices; prices at shops can differ.',
  'Prices can change; call or WhatsApp DORIS on 095628 45000 to confirm before ordering.',
]

const faqQuestions = [
  'Does DORIS make readymade septic tanks?',
  'Are DORIS septic tanks PVC?',
  'What is the price of a DORIS septic tank?',
  'Which size of septic tank do I need?',
  'Can a septic tank go under a driveway or car porch?',
  'Does DORIS install septic tanks?',
]

const districtQuestions = {
  malappuram: [
    'Where can I buy a septic tank in Malappuram?',
    'Directly from the DORIS factory in Manjeri, which delivers to the towns listed on this page, or from a shop that sells DORIS. Call the shop first to check it has the septic tank you need.',
  ],
  kozhikode: [
    'Where can I buy a septic tank in Kozhikode?',
    'DORIS delivers directly from its factory in Manjeri to Kozhikode, Feroke, Ramanattukara, Vadakara and Narikkuni. You can also ask at a shop that sells DORIS; call first to check it has the septic tank you need.',
  ],
  kannur: [
    'Where can I buy a septic tank in Kannur?',
    'In Kannur district, DORIS tanks are supplied through the shops listed on this page. Call the shop to check it has the septic tank you need. DORIS also delivers septic tanks to Kannur district directly from its factory in Manjeri, free of charge, within a week of the order. Call DORIS on 095628 45000.',
  ],
  kasaragod: [
    'Where can I buy a septic tank in Kasaragod?',
    'In Kasaragod district, DORIS tanks are supplied through the shops listed on this page. Call the shop to check it has the septic tank you need. DORIS also delivers septic tanks to Kasaragod district directly from its factory in Manjeri, free of charge, within a week of the order. Call DORIS on 095628 45000.',
  ],
}

test('the price table is septicPrices, and equals the ticket table', () => {
  assert.deepEqual(septicHub.priceRows, septicPrices.map(({ model, dailyFlushes, price }) => [model, dailyFlushes, rupee(price)]))
  assert.deepEqual(septicHub.priceRows, ticketPrices)
  assert.deepEqual(septicHub.priceNotes, priceLines)
})

test('no price figure is typed in lib/septic-tanks.ts', () => {
  const source = readFileSync(join('lib', 'septic-tanks.ts'), 'utf8')
  assert.doesNotMatch(source, /₹\s?\d/)
  for (const { price } of septicPrices) assert.ok(!source.includes(String(price)), `${price} is typed`)
})

test('the series text, "From" prices and the price FAQ follow septicPrices', () => {
  const [d, ug] = septicHub.series
  assert.deepEqual(d.lines, [
    'Heavy-duty septic tank with uniform wall thickness.',
    'Three sizes: D3 for 15–20 flushes a day, D2 for 25–35, D1 for 35–45.',
    'Two 400 mm manholes on every model.',
    'From ₹15,800.',
  ])
  assert.deepEqual(ug.lines, [
    'Single-moulded tank with a three-chamber design, for underground installation.',
    'Four models: UGS 1 for 25–30 flushes a day, UGS 2 for 35–45, UGS 3 for 55–65, UGS 4 for 70–80.',
    'Salt-resistant, non-degradable plastic suitable for saline areas.',
    'From ₹17,500.',
  ])
  assert.equal(
    septicHub.faqs[2].answer,
    'The D Series costs from ₹15,800 to ₹22,300 and the UG Series from ₹17,500 to ₹36,500, including GST. Installation and excavation are not included. These are DORIS factory prices; prices at shops can differ.',
  )
})

test('claims: salt-resistant is UG Series only; heavy-duty and uniform wall thickness are D Series only; no banned words', () => {
  const [d, ug] = septicHub.series
  const outside = (needle, allowedLines) => hubText.filter((t) => new RegExp(needle, 'i').test(t) && !allowedLines.includes(t))
  assert.deepEqual(outside('salt|saline', ug.lines), [])
  assert.deepEqual(outside('heavy-duty|heavy duty|uniform wall', d.lines), [])
  for (const text of [...hubText, districtSepticSentence, ...Object.values(districtQuestions).flat()]) {
    assert.doesNotMatch(text, /guarantee|warrant|leak|food-grade|food grade|bio septic|°C|degrees|lifespan|years|best|cheapest|No\. 1/i, text)
  }
  for (const text of hubText) assert.doesNotMatch(text, /Regatta|Sintex|Supreme|Vectus|Plasto/i, text)
})

test('the free-delivery sentences are the district pages\' own, and Kannur and Kasaragod delivery is for septic tanks only', () => {
  const where = Object.fromEntries(septicHub.where.map((w) => [w.district, w.text]))
  const district = (slug) => districts.find((d) => d.slug === slug)
  assert.ok(where.malappuram.includes(district('malappuram').deliveryNote))
  assert.ok(where.kozhikode.includes('Delivery is free anywhere in Kozhikode district.'))
  assert.ok(district('kozhikode').dealerLed.deliveryText.endsWith('Delivery is free anywhere in Kozhikode district.'))
  for (const name of ['Kannur', 'Kasaragod']) {
    const text = where[name.toLowerCase()]
    for (const sentence of text.match(/[^.]+\./g).filter((s) => /deliver|free/i.test(s))) {
      assert.match(sentence.trim(), new RegExp(`^DORIS also delivers septic tanks to ${name} district directly from its factory in Manjeri, free of charge, within a week of the order\\.$`))
    }
  }
  assert.deepEqual(septicHub.where.map(({ district }) => district), districts.map(({ slug }) => slug))
})

test('GEO-072: Kerala in the title, description and prices heading; the H1 stays', () => {
  assert.equal(septicHub.metaTitle, 'Septic Tanks in Kerala: Malappuram, Kozhikode, Kannur, Kasaragod')
  assert.equal(septicHub.metaDescription, 'Readymade plastic septic tanks made by DORIS in Manjeri, Kerala. D Series and three-chamber UG Series, for 15 to 80 flushes a day. Sizes, prices and where to buy in North Kerala.')
  assert.equal(septicHub.pricesHeading, 'Septic tank prices in Kerala')
  assert.equal(septicHub.title, 'Septic tanks in Malappuram, Kozhikode, Kannur and Kasaragod')
})

test('the FAQs, the guide links and the Malayalam summary', () => {
  assert.deepEqual(septicHub.faqs.map(({ question }) => question), faqQuestions)
  // GEO-068 added the design guide after the size guide.
  assert.deepEqual(septicHub.guideSlugs, ['septic-tank-size-guide', 'septic-tank-design', 'septic-tank-installation-guide', 'plastic-vs-concrete-septic-tank'])
  assert.ok(!septicHub.malayalamSummary.includes('₹'))
  assert.match(septicHub.malayalamSummary, /^DORIS മഞ്ചേരിയിലെ/)
})

test('district pages: the added septic question, last in each list', () => {
  for (const d of districts) {
    const [question, answer] = districtQuestions[d.slug]
    assert.deepEqual(d.faqs.at(-1), { question, answer }, d.slug)
    assert.equal(d.faqs.filter((f) => /septic/i.test(f.question)).length, 1, d.slug)
  }
})

test('septic product titles and descriptions; names stay', () => {
  const product = (slug) => products.find((p) => p.slug === slug)
  assert.deepEqual(product('septic-tank').pageMetadata, {
    title: 'Plastic Septic Tank, D Series: 15 to 45 Flushes | DORIS',
    description: 'Readymade plastic septic tank made by DORIS in Manjeri, Kerala. Heavy-duty D Series in three sizes, from 15–20 to 35–45 flushes a day. Sizes and prices.',
  })
  assert.deepEqual(product('septic-tank-ug-series').pageMetadata, {
    title: 'Underground Plastic Septic Tank, 3-Chamber UG Series | DORIS',
    description: 'Readymade three-chamber plastic septic tank made by DORIS in Manjeri, Kerala. Single-moulded UG Series, salt-resistant for saline areas, for 25 to 80 flushes a day.',
  })
  assert.equal(product('septic-tank').name, 'Doris Premium Heavy Duty Septic Tanks - D Series')
  assert.equal(product('septic-tank-ug-series').name, 'Doris Premium Septic Tank - UG Series')
})

// GEO-072 added /water-tanks/kerala: 41 URLs.
test('the sitemap has 41 URLs, each once, with /septic-tanks', () => {
  const locs = [...readFileSync(join('public', 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => loc)
  assert.equal(locs.length, 41)
  assert.equal(new Set(locs).size, 41)
  assert.ok(locs.includes('https://www.dorisglobal.com/septic-tanks'))
})

// Built pages.
const built = (route) => join('.next', 'server', 'app', `${route}.html`)
const builtAvailable = existsSync(built('septic-tanks'))
const decode = (s) => s.replace(/<!-- -->/g, '').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&gt;/g, '>').replace(/&lt;/g, '<')
const visible = (html) => decode(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ')
const graph = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, j]) => [JSON.parse(j)].flatMap((d) => d['@graph'] ?? [d]))

test('built /septic-tanks: one h1, title, canonical, prices, FAQPage, no Offer, no GTM', { skip: !builtAvailable && 'no build' }, () => {
  const html = readFileSync(built('septic-tanks'), 'utf8')
  const text = visible(html)
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map(([, h]) => decode(h.replace(/<[^>]+>/g, '')).trim())
  assert.deepEqual(h1s, [septicHub.title])
  assert.equal(decode(html.match(/<title>([^<]*)<\/title>/)[1]), septicHub.metaTitle)
  assert.match(html, /<link rel="canonical" href="https:\/\/www\.dorisglobal\.com\/septic-tanks"/)
  assert.doesNotMatch(html, /hrefLang|hreflang/)
  assert.ok(!html.includes('GTM-'))
  assert.doesNotMatch(html, /"offers"|"Offer"|AggregateOffer|aggregateRating|"review"/)
  const nodes = graph(html)
  assert.deepEqual(nodes.map((n) => n['@type']).sort(), ['BreadcrumbList', 'FAQPage', 'ItemList', 'Organization'])
  assert.deepEqual(nodes.find((n) => n['@type'] === 'ItemList').itemListElement.map(({ url }) => url), [
    'https://www.dorisglobal.com/products/septic-tank',
    'https://www.dorisglobal.com/products/septic-tank-ug-series',
  ])
  const summaries = [...html.matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>/g)].map(([, s]) => decode(s.replace(/<[^>]+>/g, '')).trim())
  assert.deepEqual(summaries, faqQuestions)
  assert.deepEqual(nodes.find((n) => n['@type'] === 'FAQPage').mainEntity.map(({ name }) => name), faqQuestions)
  for (const [model, flushes, price] of ticketPrices) assert.ok(text.includes(`${model} ${flushes} ${price}`), model)
  for (const line of priceLines) assert.ok(text.includes(line), line)
  assert.match(html, /<p lang="ml"/)
  // Every ₹ figure on the page is a septic price.
  const allowed = new Set(septicPrices.map(({ price }) => rupee(price)))
  for (const figure of text.match(/₹\d{1,3}(?:,\d{3})*/g)) assert.ok(allowed.has(figure), figure)
})

test('built district pages: septic heading, sentence, link and question; no ₹', { skip: !builtAvailable && 'no build' }, () => {
  for (const d of districts) {
    const html = readFileSync(built(`water-tanks/${d.slug}`), 'utf8')
    const text = visible(html)
    assert.ok(text.includes(`Septic tanks in ${d.name}`), d.slug)
    assert.ok(text.includes(districtSepticSentence), d.slug)
    assert.match(html, /href="\/septic-tanks"[^>]*>Septic tank sizes and prices/, d.slug)
    assert.ok(text.includes(districtQuestions[d.slug][0]), d.slug)
    assert.ok(!text.includes('₹'), d.slug)
  }
})

test('built pages: links to /septic-tanks from the two product pages, /products and the four septic guides only', { skip: !builtAvailable && 'no build' }, () => {
  for (const slug of ['septic-tank', 'septic-tank-ug-series']) {
    const html = readFileSync(built(`products/${slug}`), 'utf8')
    assert.match(html, new RegExp(`href="/septic-tanks"[^>]*>${septicHubLinkText}<`), slug)
    assert.equal(graph(html).filter((n) => n.offers).length, 1, slug)
  }
  assert.match(readFileSync(built('products'), 'utf8'), /href="\/septic-tanks"/)
  for (const slug of septicHub.guideSlugs) assert.match(readFileSync(built(`guides/${slug}`), 'utf8'), /href="\/septic-tanks"/, slug)
  for (const slug of ['how-to-clean-water-tank', 'water-tank-price-list', 'plastic-vs-steel-water-tank']) {
    assert.doesNotMatch(readFileSync(built(`guides/${slug}`), 'utf8'), /href="\/septic-tanks"/, slug)
  }
  assert.doesNotMatch(readFileSync(built('products/overhead-water-tank'), 'utf8'), /href="\/septic-tanks"/)
})
