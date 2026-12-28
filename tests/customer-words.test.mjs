import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'

// GEO-057 · Phase 1: the customer's words in titles, headlines and FAQs. Compile the data first:
// node node_modules/typescript/bin/tsc lib/guides.ts lib/products.ts --module commonjs --target ES2022 --outDir $env:GEO057_TEST_BUILD --skipLibCheck --strict
// After `npm run build`, the checks also run on the built pages.
const compiled = process.env.GEO057_TEST_BUILD
const load = async (name) => (await import(pathToFileURL(join(compiled, `${name}.js`)).href)).default
const { guides } = await load('guides')
const { products } = await load('products')

const guide = (slug) => guides.find((g) => g.slug === slug)
const product = (slug) => products.find((p) => p.slug === slug)
/** Every string value inside a value, e.g. all text of a guide or product. */
const strings = (value) =>
  typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(strings) : []

const headings = {
  'overhead-water-tank': 'DORIS Premium 3 Layer Overhead Water Tank, White',
  'black-2-layer-tank': 'DORIS Premium 2 Layer Water Tank, Black',
  'blue-2-layer-tank': 'DORIS Premium 2 Layer Water Tank, Blue',
  'cool-tank': 'DORIS Cool Tank: 4 Layer Water Tank',
  'four-layer-foam-tank': 'DORIS Premium 4 Layer Foam Water Tank, White',
  'capsule-tank': 'DORIS Premium Capsule 3 Layer Water Tank, White',
}
// The product names on main before GEO-057, written out independently: they must not change.
const names = {
  'overhead-water-tank': 'Doris Premium 3 Layer - White',
  'black-2-layer-tank': 'Doris Premium 2 Layer - Black',
  'blue-2-layer-tank': 'Doris Premium 2 Layer - Blue',
  'cool-tank': 'Cool Tank',
  'easy-clean-tank': 'DORIS Easy Clean 5-Layer Water Tank',
  'four-layer-foam-tank': 'Doris Premium 4 Layer Foam tank - White',
  'septic-tank': 'Doris Premium Heavy Duty Septic Tanks - D Series',
  'septic-tank-ug-series': 'Doris Premium Septic Tank - UG Series',
  'capsule-tank': 'Doris Premium Capsule 3 Layer - White',
}
const bannedInNewText = /\bbest\b|No\. ?1|leak|\bISI\b|\bBIS\b|steel|square|underground water tank/i

test('product headlines: heading on exactly six products; names unchanged', () => {
  assert.deepEqual(Object.fromEntries(products.filter((p) => p.heading).map((p) => [p.slug, p.heading])), headings)
  assert.deepEqual(Object.fromEntries(products.map((p) => [p.slug, p.name])), names)
  for (const heading of Object.values(headings)) assert.doesNotMatch(heading, bannedInNewText, heading)
})

// GEO-068: the septic tank design guide uses "sewage" for the waste itself (IS 2470 wording, approved
// 22 Dec 2026). "Sewage tank" (register A18) still appears once, in one FAQ question on the size guide.
test('"sewage tank" appears once, in one FAQ question on the septic size guide; "sewage" elsewhere only on the design guide', () => {
  const hits = [...guides, ...products].flatMap((item) => strings(item).filter((s) => /sewage/i.test(s)).map((s) => [item.slug, s]))
  assert.deepEqual(hits.filter(([, s]) => /sewage tank/i.test(s)), [['septic-tank-size-guide', 'Is a septic tank the same as a sewage tank?']])
  assert.deepEqual([...new Set(hits.filter(([, s]) => !/sewage tank/i.test(s)).map(([slug]) => slug))], ['septic-tank-design'])
})

test('GEO-061: "steel" appears in one guide only, and in no product', () => {
  const guideHits = guides.filter((item) => strings(item).some((s) => /steel/i.test(s))).map(({ slug }) => slug)
  assert.deepEqual(guideHits, ['plastic-vs-steel-water-tank'])
  // On main the "steel stand" image texts are in lib/districts.ts and the home page, not in lib/products.ts.
  const productHits = products.flatMap((item) => strings(item).filter((s) => /steel/i.test(s) && !/steel stand/i.test(s)).map(() => item.slug))
  assert.deepEqual(productHits, [])
  assert.deepEqual(products.filter((item) => strings(item).some((s) => /steel/i.test(s))).map(({ slug }) => slug), [])
})

// GEO-068: the septic tank design guide's approved text says "readymade" too.
test('"readymade" appears only on the two septic comparison and design guides and the two septic product pages', () => {
  const where = [...guides, ...products].filter((item) => strings(item).some((s) => /ready-?made/i.test(s))).map(({ slug }) => slug)
  assert.deepEqual(where.sort(), ['plastic-vs-concrete-septic-tank', 'septic-tank', 'septic-tank-design', 'septic-tank-ug-series'])
})

test('"PVC" appears only in the three new FAQs and the installation guide pipe line', () => {
  const hits = [...guides, ...products].flatMap((item) => strings(item).filter((s) => /PVC/.test(s)).map(() => item.slug))
  assert.deepEqual(hits.sort(), [
    'plastic-vs-concrete-septic-tank', 'plastic-vs-concrete-septic-tank',
    'septic-tank', 'septic-tank',
    'septic-tank-installation-guide',
    'septic-tank-ug-series', 'septic-tank-ug-series',
  ])
  for (const slug of ['septic-tank', 'septic-tank-ug-series']) {
    assert.match(product(slug).faqs.at(-1).answer, /^No\. It is moulded from polyethylene \(LLDPE\), not PVC\.$/)
  }
  assert.equal(guide('plastic-vs-concrete-septic-tank').faqs.at(-1).question, 'Is a plastic septic tank made of PVC?')
})

test('Capsule: loft title, tip and FAQ; product FAQ answers have no link markup', () => {
  const capsule = product('capsule-tank')
  assert.equal(capsule.pageMetadata.title, 'DORIS Capsule Loft Water Tank, 3 Layer | 1,000 L and 1,500 L')
  assert.equal(capsule.hoppyTip.title, 'A low loft tank')
  assert.deepEqual(capsule.faqs.map(({ question }) => question), ['Is the DORIS Capsule a loft tank?'])
  assert.match(capsule.faqs[0].answer, /1,035 mm high at 1,000 L and 1,160 mm high at 1,500 L/)
  for (const p of products) for (const { answer } of p.faqs ?? []) assert.doesNotMatch(answer, /\]\(/, p.slug)
})

test('text added by GEO-057 has none of the banned words', () => {
  const added = [
    ...Object.values(headings),
    ...product('capsule-tank').faqs.flatMap(strings),
    ...product('septic-tank').faqs.flatMap(strings),
    ...product('septic-tank-ug-series').faqs.flatMap(strings),
    product('capsule-tank').pageMetadata.title, product('capsule-tank').pageMetadata.description, product('capsule-tank').hoppyTip.title,
    ...strings(guide('water-tank-price-list').sections.find(({ heading }) => heading === 'Water tank price by size')),
    ...guide('water-tank-price-list').faqs.slice(5).flatMap(strings),
    ...strings(guide('1000-litre-water-tank-size-guide').sections.at(-1)),
    ...strings(guide('1000-litre-water-tank-size-guide').faqs[0]),
    guide('1000-litre-water-tank-size-guide').metaTitle, guide('1000-litre-water-tank-size-guide').title,
    ...strings(guide('septic-tank-size-guide').sections.at(-1)),
    ...guide('septic-tank-size-guide').faqs.slice(3).flatMap(strings),
    ...strings(guide('plastic-vs-concrete-septic-tank').sections[1]),
    ...strings(guide('plastic-vs-concrete-septic-tank').faqs.at(-1)),
    ...strings(guide('what-is-lldpe-water-tank').faqs[0]),
    guide('what-is-lldpe-water-tank').sections[1].heading,
  ]
  assert.ok(added.length > 40)
  for (const text of added) assert.doesNotMatch(text, bannedInNewText, text)
})

const built = (path) => join('.next', 'server', 'app', `${path}.html`)
const builtAvailable = existsSync(built('guides/water-tank-price-list'))

test('built pages: titles, one h1 each, and JSON-LD that parses', { skip: !builtAvailable && 'no build' }, () => {
  const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/<!-- -->/g, '')
  const expect = {
    index: ['DORIS Water Tanks and Septic Tanks | Manjeri, Kerala', null],
    products: ['Water Tanks, 500 L to 5,000 L, and Septic Tanks | DORIS', null],
    ...Object.fromEntries(['water-tank-price-list', '1000-litre-water-tank-size-guide', 'septic-tank-size-guide', 'plastic-vs-concrete-septic-tank', 'what-is-lldpe-water-tank']
      .map((slug) => [`guides/${slug}`, [guide(slug).metaTitle, guide(slug).h1 ?? guide(slug).title]])),
    ...Object.fromEntries(products.map((p) => [`products/${p.slug}`, [p.pageMetadata.title, p.heading ?? p.name]])),
  }
  for (const [path, [title, h1]] of Object.entries(expect)) {
    const html = readFileSync(built(path), 'utf8')
    assert.equal(decode(html.match(/<title>([^<]*)<\/title>/)[1]), title, path)
    const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => decode(m[1].replace(/<[^>]+>/g, '')).trim())
    assert.equal(h1s.length, 1, path)
    if (h1) assert.equal(h1s[0], h1, path)
    for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(json)
  }
  for (const slug of ['water-tank-price-list', '1000-litre-water-tank-size-guide', 'septic-tank-size-guide', 'plastic-vs-concrete-septic-tank', 'what-is-lldpe-water-tank']) {
    const html = readFileSync(built(`guides/${slug}`), 'utf8')
    const graph = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, j]) => [JSON.parse(j)].flatMap((d) => d['@graph'] ?? [d]))
    const faqPage = graph.find((node) => node['@type'] === 'FAQPage')
    assert.deepEqual(faqPage.mainEntity.map(({ name }) => name), guide(slug).faqs.map(({ question }) => question), slug)
  }
  const priceHtml = readFileSync(built('guides/water-tank-price-list'), 'utf8')
  assert.equal((priceHtml.match(/<h3[\s>]/g) ?? []).length >= 7, true)
  assert.equal((priceHtml.match(/<table[\s>]/g) ?? []).length, 4)
  // Breadcrumbs, cards and the FAQ heading still use the product name.
  const capsule = readFileSync(built('products/capsule-tank'), 'utf8')
  assert.ok(decode(capsule).includes(`aria-current="page" class="font-medium text-[#1d1d1f]">${names['capsule-tank']}</li>`))
})
