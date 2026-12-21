import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'

// GEO-061: the plastic or steel water tank guide. Compile the data first:
// node node_modules/typescript/bin/tsc lib/guides.ts --module commonjs --target ES2022 --outDir $env:GEO061_TEST_BUILD --skipLibCheck --strict
// lib/price-list.ts and lib/districts.ts compile with it through the imports.
// After `npm run build`, the checks also run on the built page.
const compiled = process.env.GEO061_TEST_BUILD
const load = async (name) => (await import(pathToFileURL(join(compiled, `${name}.js`)).href)).default
const { guides } = await load('guides')
const { premiumPrices } = await load('price-list')

// The approved text (Management, 20 Dec 2026), copied from growth/GEO-061/GEO-061_guide_approved.json.
const [approved] = JSON.parse(readFileSync(join('tests', 'fixtures', 'geo061-steel-guide.json'), 'utf8'))
const slug = 'plastic-vs-steel-water-tank'
const guide = guides.find((g) => g.slug === slug)
const rupee = (n) => `₹${String(n).replace(/\B(?=(\d{3})+$)/, ',')}`

/** Every string value inside a value. */
const strings = (value) =>
  typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(strings) : []
/** Link markup removed: '[text](/path)' → 'text'. */
const plain = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
const pageText = strings({ ...guide, slug: '', reviewedDate: '' }).map(plain)
const pricesSection = guide.sections.find(({ heading }) => heading === 'DORIS polyethylene tanks and prices')
const count = (texts, needle) => texts.reduce((n, t) => n + t.split(needle).length - 1, 0)

test('the guide equals the approved text, apart from reviewedDate', () => {
  const { reviewedDate, ...rest } = guide
  assert.match(reviewedDate, /^\d{4}-\d{2}-\d{2}$/)
  assert.deepEqual(rest, approved)
  const order = guides.map((g) => g.slug)
  assert.equal(order[order.indexOf('2000-litre-water-tank') + 1], slug)
})

test('the four DORIS prices are the 1,000 L row of the price list, not typed', () => {
  const row = premiumPrices.find(({ litres }) => litres === 1000)
  const table = pricesSection.blocks.find((b) => b.type === 'table')
  assert.deepEqual(table.rows.map(([, price]) => price), [row.twoLayerBlack, row.twoLayerBlue, row.twoLayerBrown, row.threeLayerWhite].map(rupee))
  const source = readFileSync(join('lib', 'guides.ts'), 'utf8')
  const entry = source.slice(source.indexOf(`slug: '${slug}'`))
  for (const figure of table.rows.map(([, price]) => price)) assert.ok(!entry.includes(figure), `${figure} is typed in lib/guides.ts`)
})

test('the guide says DORIS does not make steel tanks', () => {
  const sentence = 'DORIS makes polyethylene tanks and does not make steel tanks.'
  assert.ok(guide.shortAnswer.includes(sentence))
  assert.ok(guide.faqs[0].answer.includes(sentence))
})

test('the factory-prices and call-to-confirm lines appear once, in the DORIS prices section', () => {
  const sectionText = strings(pricesSection)
  for (const line of [
    'These are DORIS factory prices; prices at shops can differ.',
    'Prices can change; call or WhatsApp DORIS on 095628 45000 to confirm before ordering.',
  ]) {
    assert.equal(count(pageText, line), 1, line)
    assert.equal(count(sectionText, line), 1, line)
  }
})

test('the three claim lines appear once, only in the DORIS prices section', () => {
  const sectionText = strings(pricesSection)
  for (const line of [
    'Moulded from 100% virgin, food-grade LLDPE, with a UV-stabilised outer layer.',
    '10-year replacement guarantee. Terms are on the DORIS guarantee card.',
    'Made by DORIS in Manjeri, Kerala.',
  ]) {
    assert.equal(count(pageText, line), 1, line)
    assert.equal(count(sectionText, line), 1, line)
  }
  assert.equal(count(pageText, 'food-grade'), 1)
  assert.equal(count(pageText, 'guarantee'), 2) // the guarantee line and its "guarantee card"
})

test('no banned words', () => {
  const anywhere = /leak|antibacterial|cheapest|deliver|in stock|warrant|°C|degrees|cooler|hotter|unsafe/i
  const whole = /\b(ISI|BIS)\b|\bNo\. 1\b|\b(best|leading)\b/i
  for (const text of pageText) {
    assert.doesNotMatch(text, anywhere, text)
    assert.doesNotMatch(text, whole, text)
    for (const [match] of text.matchAll(/\d[\d,.]*[- ]years?\b/gi)) assert.equal(match, '10-year', text)
  }
})

test('internal links point to sitemap pages; the six external sources are https', () => {
  const locs = new Set([...readFileSync(join('public', 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => loc))
  assert.ok(locs.size >= 38) // GEO-061 made 38; GEO-067 adds /septic-tanks (pinned in tests/septic-tanks.test.mjs)
  assert.ok(locs.has(`https://www.dorisglobal.com/guides/${slug}`))
  const hrefs = strings(guide).flatMap((t) => [...t.matchAll(/\]\(([^)]+)\)/g)].map(([, href]) => href))
  const internal = hrefs.filter((href) => href.startsWith('/'))
  assert.ok(internal.length >= 5)
  for (const href of internal) assert.ok(locs.has(`https://www.dorisglobal.com${href}`), href)
  const external = guide.sources.flatMap((t) => [...t.matchAll(/\]\(([^)]+)\)/g)].map(([, href]) => href))
  assert.equal(external.length, 6)
  for (const href of external) assert.match(href, /^https:\/\//, href)
  assert.deepEqual(hrefs.filter((href) => !href.startsWith('/')), external)
})

const built = join('.next', 'server', 'app', 'guides', `${slug}.html`)
const decode = (s) => s.replace(/<!-- -->/g, '').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"')

test('built page: one h1, three tables, five FAQs, self canonical, no GTM ID', { skip: !existsSync(built) && 'no build' }, () => {
  const html = readFileSync(built, 'utf8')
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => decode(m[1].replace(/<[^>]+>/g, '')).trim())
  assert.deepEqual(h1s, [approved.title])
  assert.equal(decode(html.match(/<title>([^<]*)<\/title>/)[1]), approved.metaTitle)
  assert.equal((html.match(/<table[\s>]/g) ?? []).length, 3)
  assert.match(html, new RegExp(`<link rel="canonical" href="https://www\\.dorisglobal\\.com/guides/${slug}"`))
  assert.ok(!html.includes('GTM-'))
  const graph = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, j]) => [JSON.parse(j)].flatMap((d) => d['@graph'] ?? [d]))
  const faqPage = graph.find((node) => node['@type'] === 'FAQPage')
  assert.equal(faqPage.mainEntity.length, 5)
  assert.deepEqual(faqPage.mainEntity.map(({ name }) => name), approved.faqs.map(({ question }) => question))
})
