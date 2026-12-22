import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'

// GEO-068: the septic tank design guide (Management, 22 Dec 2026: "approved the other guide too").
// Compile the guide data first, as in tests/septic-tanks.test.mjs, into GEO068_TEST_BUILD.
const compiled = process.env.GEO068_TEST_BUILD
const load = async (name) => (await import(pathToFileURL(join(compiled, `${name}.js`)).href)).default
const { guides } = await load('guides')
const { septicHub } = await load('septic-tanks')

const slug = 'septic-tank-design'
const guide = guides.find((g) => g.slug === slug)
const strings = (value) => (typeof value === 'string' ? [value] : Array.isArray(value) ? value.flatMap(strings) : value && typeof value === 'object' ? Object.values(value).flatMap(strings) : [])
const allText = strings(guide).join('\n')
const links = [...allText.matchAll(/\]\(([^)]+)\)/g)].map(([, href]) => href)

test('the guide exists with the approved title, meta, ten sections and six FAQs', () => {
  assert.ok(guide)
  assert.equal(guide.metaTitle, 'Septic Tank Design for a House: Chambers, Layout and Soak Pit | DORIS')
  assert.equal(guide.title, 'Septic tank design: chambers, layout and soak pit')
  assert.match(guide.shortAnswer, /^a household septic system has three parts:/)
  assert.deepEqual(guide.sections.map(({ heading }) => heading), [
    'The layout, from the toilet to the soil',
    'What happens inside the tank',
    'How many chambers?',
    'The minimum size',
    'The vent pipe',
    'Access for cleaning',
    'The soak pit',
    'Distances from the well, the boundary and the house',
    'Before first use',
    'Built on site or readymade',
  ])
  assert.equal(guide.faqs.length, 6)
  assert.match(guide.malayalamSummary, /50 mm വെന്റ് പൈപ്പ്/)
  assert.equal(guides.filter((g) => g.slug === slug).length, 1)
})

test('the distances table has the four approved rows', () => {
  const table = guide.sections.flatMap(({ blocks }) => blocks).find(({ type }) => type === 'table')
  assert.deepEqual(table.columns, ['Rule', 'Distance', 'Applies to'])
  assert.deepEqual(table.rows.map((row) => row[1]), [
    'At least 7.5 m from any existing well used for drinking or household water',
    'At least 1.2 m from the plot boundaries',
    'Not closer than 18 m to any source of drinking water',
    'Not closer than 6 m to the nearest building people live in',
  ])
})

test('banned words: claims, prices, other brands, pipe size, salt and heavy-duty', () => {
  assert.doesNotMatch(allText, /warranty|guarantee|lifespan|life span|leak-?proof|food-grade|bio[ -]?septic/i)
  assert.doesNotMatch(allText, /₹|\brs\.?\s?\d|rupee/i)
  assert.doesNotMatch(allText, /sintex|regatta|vectus|supreme|kaveri|penguin/i)
  assert.doesNotMatch(allText, /3 inch|75 mm pipe|3 ഇഞ്ച്/)
  assert.doesNotMatch(allText, /salt-resistant|saline|heavy-duty/i)
  assert.ok(allText.includes('Use 4 inch (100 mm) pipe for the inlet and outlet.'))
  // 75 mm appears once, as the aggregate behind the soak pit lining, not as a pipe size.
  assert.deepEqual(allText.match(/75 mm[^,;.]*/g), ['75 mm of clean coarse aggregate behind the lining'])
})

test('internal links point at existing pages', () => {
  const slugs = new Set(guides.map((g) => g.slug))
  assert.deepEqual(links.filter((href) => href.startsWith('/')), [
    '/products/septic-tank-ug-series',
    '/guides/septic-tank-size-guide',
    '/guides/septic-tank-installation-guide',
    '/products/septic-tank',
    '/septic-tanks',
    '/guides/plastic-vs-concrete-septic-tank',
  ])
  for (const href of links.filter((h) => h.startsWith('/guides/'))) assert.ok(slugs.has(href.slice(8)), href)
})

test('the size and installation guides link to the design guide; the hub lists it after the size guide', () => {
  const text = (s) => strings(guides.find((g) => g.slug === s)).join('\n')
  assert.ok(text('septic-tank-size-guide').includes('For the layout, chambers, vent pipe and soak pit, see the [septic tank design guide](/guides/septic-tank-design).'))
  assert.ok(text('septic-tank-installation-guide').includes('The layout and the soak pit: see the [septic tank design guide](/guides/septic-tank-design)'))
  assert.deepEqual(septicHub.guideSlugs.slice(0, 2), ['septic-tank-size-guide', slug])
})

test('the sitemap lists the guide once', () => {
  const sitemap = readFileSync(join('public', 'sitemap.xml'), 'utf8')
  assert.equal(sitemap.split('<loc>https://www.dorisglobal.com/guides/septic-tank-design</loc>').length, 2)
})

const built = join('.next', 'server', 'app', 'guides', `${slug}.html`)
test('built page: canonical, one h1, JSON-LD without Offer or price, hub link', { skip: !existsSync(built) && 'no build' }, () => {
  const html = readFileSync(built, 'utf8')
  assert.match(html, /<link rel="canonical" href="https:\/\/www\.dorisglobal\.com\/guides\/septic-tank-design"/)
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1)
  const graphs = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(([, json]) => JSON.parse(json))
  const types = JSON.stringify(graphs)
  assert.match(types, /"FAQPage"/)
  assert.match(types, /"BreadcrumbList"/)
  assert.doesNotMatch(types, /"Offer"|"Product"|"price"/)
  assert.match(html, /href="\/septic-tanks"/)
})
