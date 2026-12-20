import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'

// GEO-060: the 500 litre and 2,000 litre water tank guides. Compile the data first:
// node node_modules/typescript/bin/tsc lib/guide-links.ts lib/guides.ts lib/products.ts --module commonjs --target ES2022 --outDir $env:GEO060_TEST_BUILD --skipLibCheck --strict
// lib/price-list.ts and lib/districts.ts compile with them through the imports.
// After `npm run build`, the checks also run on the built pages.
const compiled = process.env.GEO060_TEST_BUILD
const load = async (name) => (await import(pathToFileURL(join(compiled, `${name}.js`)).href)).default
const { guides } = await load('guides')
const { products } = await load('products')
const { footerGuides } = await load('guide-links')
const { premiumPrices } = await load('price-list')

// The approved text (Management, 20 Dec 2026), copied from growth/GEO-060/GEO-060_guides_approved.json.
const approved = JSON.parse(readFileSync(join('tests', 'fixtures', 'geo060-size-guides.json'), 'utf8'))
const slugs = ['500-litre-water-tank', '2000-litre-water-tank']
const guide = (slug) => guides.find((g) => g.slug === slug)
const at = (litres) => premiumPrices.find((row) => row.litres === litres)
const rupee = (n) => `₹${String(n).replace(/\B(?=(\d{3})+$)/, ',')}`
const growthReview = 'the 2,000 L and 500 L guide wording names prices: the Growth Manager must review it'

/** Every string value inside a value. */
const strings = (value) =>
  typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(strings) : []
/** Link markup removed: '[text](/path)' → 'text'. */
const plain = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
const pageText = (g) => strings({ ...g, slug: '', reviewedDate: '' }).map(plain)
const figures = (texts) => texts.flatMap((t) => t.match(/₹\d{1,3}(?:,\d{3})*/g) ?? [])

test('both guides exist and equal the approved text, apart from reviewedDate', () => {
  assert.deepEqual(approved.map(({ slug }) => slug), slugs)
  for (const data of approved) {
    const { reviewedDate, ...rest } = guide(data.slug)
    assert.match(reviewedDate, /^\d{4}-\d{2}-\d{2}$/)
    assert.deepEqual(rest, data, data.slug)
  }
  // Placed right after the self-cleaning guide, the 500 L guide first (later guides may follow).
  const order = guides.map(({ slug }) => slug)
  const after = order.indexOf('self-cleaning-water-tank') + 1
  assert.deepEqual(order.slice(after, after + 2), slugs)
})

test('every ₹ figure comes from lib/price-list.ts', () => {
  const p500 = at(500), p750 = at(750), p1000 = at(1000), p1500 = at(1500), p2000 = at(2000), p3000 = at(3000)
  const allowed = {
    '500-litre-water-tank': [p500.twoLayerBlack, p500.twoLayerBlue, p500.threeLayerWhite, p500.twoLayerBrown, p750.threeLayerWhite, p1000.threeLayerWhite],
    '2000-litre-water-tank': [
      p2000.twoLayerBlack, p2000.twoLayerBlue, p2000.twoLayerBrown, p2000.threeLayerWhite,
      p1000.threeLayerWhite, p1500.threeLayerWhite, p3000.threeLayerWhite, 2 * p1000.twoLayerBrown,
    ],
  }
  for (const slug of slugs) {
    const known = new Set(allowed[slug].map(rupee))
    const found = figures(pageText(guide(slug)))
    assert.ok(found.length > 5, slug)
    for (const figure of found) assert.ok(known.has(figure), `${slug}: ${figure}`)
    assert.deepEqual(new Set(found), known, slug)
  }
})

test('one 2,000 L tank costs the same as two 1,000 L tanks, except in Brown', () => {
  const p1000 = at(1000), p2000 = at(2000)
  for (const column of ['threeLayerWhite', 'twoLayerBlack', 'twoLayerBlue']) {
    assert.equal(p2000[column], 2 * p1000[column], `${column}: ${growthReview}`)
  }
  assert.ok(p2000.twoLayerBrown < 2 * p1000.twoLayerBrown, `twoLayerBrown: ${growthReview}`)
})

test('the cheapest and dearest colours named in the guides still hold', () => {
  const cols = ['threeLayerWhite', 'twoLayerBlack', 'twoLayerBlue', 'twoLayerBrown']
  const order = (litres) => [...cols].sort((a, b) => at(litres)[a] - at(litres)[b])
  assert.equal(order(500)[0], 'twoLayerBlack', growthReview)
  assert.equal(order(500).at(-1), 'twoLayerBrown', growthReview)
  assert.equal(order(2000)[0], 'twoLayerBlack', growthReview)
  assert.equal(order(2000).at(-1), 'threeLayerWhite', growthReview)
})

test('the sizes match the Premium 3 Layer dimension table', () => {
  const table = products.find((p) => p.slug === 'overhead-water-tank').specs.find((s) => s.type === 'table').table
  const dims = Object.fromEntries(table.rows.map(([litres, diameter, height]) => [litres, [diameter, height]]))
  assert.deepEqual(dims[500], [820, 850])
  assert.deepEqual(dims[750], [980, 1067])
  assert.deepEqual(dims[1000], [1080, 1180])
  assert.deepEqual(dims[2000], [1325, 1564])
  const g500 = pageText(guide('500-litre-water-tank')).join(' ')
  const g2000 = pageText(guide('2000-litre-water-tank')).join(' ')
  for (const text of ['820 mm diameter × 850 mm high', '820 mm × 850 mm', '980 mm × 1,067 mm', '1,080 mm × 1,180 mm']) assert.ok(g500.includes(text), text)
  for (const text of ['1,325 mm diameter × 1,564 mm high', '1,325 mm across, 1,564 mm high', '1,080 mm across, 1,180 mm high']) assert.ok(g2000.includes(text), text)
})

test('every text and section with a ₹ figure says "DORIS factory prices"', () => {
  for (const slug of slugs) {
    const g = guide(slug)
    const texts = [g.shortAnswer, ...g.faqs.map(({ answer }) => answer), ...g.sections.flatMap(({ blocks }) => blocks.filter((b) => b.type === 'p').map(({ text }) => text))]
    for (const text of texts.filter((t) => t.includes('₹'))) assert.ok(text.includes('DORIS factory prices'), `${slug}: ${text}`)
    for (const section of g.sections.filter((s) => strings(s).some((t) => t.includes('₹')))) {
      assert.ok(strings(section).some((t) => t.includes('DORIS factory prices')), `${slug}: ${section.heading}`)
    }
  }
})

test('no banned words on either guide', () => {
  const capitals = /\b(ISI|BIS|ISO|PVC)\b/
  const whole = /\b(free|best|leading)\b/i
  const anywhere = /deliver|in stock|made to order|comes with its lid|warrant|antibacterial|leak|No\. 1|cheapest|lowest|steel|square|underground|sewage|readymade|insulat|self-clean|°C/i
  for (const slug of slugs) {
    for (const text of pageText(guide(slug))) {
      assert.doesNotMatch(text, capitals, `${slug}: ${text}`)
      assert.doesNotMatch(text, whole, `${slug}: ${text}`)
      assert.doesNotMatch(text, anywhere, `${slug}: ${text}`)
    }
  }
})

test('food-grade, the guarantee and the other tank names appear only in the "Which DORIS tanks" section', () => {
  for (const slug of slugs) {
    const g = guide(slug)
    const all = pageText(g)
    const count = (word) => all.reduce((n, t) => n + t.split(word).length - 1, 0)
    const section = g.sections.find(({ heading }) => /^Which DORIS tanks come in .+ L\?$/.test(heading))
    const sectionText = strings(section).map(plain)
    assert.equal(count('food-grade'), 1, slug)
    assert.equal(count('replacement guarantee'), 1, slug)
    assert.equal(count('guarantee'), 2, slug) // the guarantee line and its "guarantee card"
    assert.ok(sectionText.some((t) => t.includes('food-grade')) && sectionText.some((t) => t.includes('10-year replacement guarantee')), slug)
    const table = section.blocks.find((b) => b.type === 'table')
    assert.deepEqual(table.rows.map(([tank]) => plain(tank)), ['Premium 3 Layer', 'Premium 2 Layer'], slug)
    const firstP = section.blocks.find((b) => b.type === 'p').text
    for (const name of ['Cool Tank', 'Easy Clean', '4 Layer Foam', 'Capsule']) {
      assert.equal(count(name), 1, `${slug}: ${name}`)
      assert.ok(firstP.includes(name), `${slug}: ${name}`)
    }
  }
})

test('every product and guide link resolves, including the new links', () => {
  const guideSlugs = new Set(guides.map(({ slug }) => slug))
  const productSlugs = new Set(products.map(({ slug }) => slug))
  const links = (texts) => texts.flatMap((t) => [...t.matchAll(/\]\((\/[^)]+)\)/g)].map(([, href]) => href))
  const priceList = guide('water-tank-price-list')
  const thousand = guide('1000-litre-water-tank-size-guide')
  const hrefs = [
    ...links(slugs.flatMap((slug) => strings(guide(slug)))),
    ...links(strings(priceList)), ...links(strings(thousand)),
    ...footerGuides.map(({ href }) => href),
  ]
  for (const href of hrefs) {
    if (href.startsWith('/guides/')) assert.ok(guideSlugs.has(href.slice(8)), href)
    else if (href.startsWith('/products/')) assert.ok(productSlugs.has(href.slice(10)), href)
  }
  assert.ok(hrefs.includes('/guides/500-litre-water-tank') && hrefs.includes('/guides/2000-litre-water-tank'))
})

// GEO-060 took the sitemap to 37 URLs; later guides add more (GEO-061: 38, checked in tests/steel-guide.test.mjs).
test('the sitemap has each URL once, with both new guides', () => {
  const locs = [...readFileSync(join('public', 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => loc)
  assert.ok(locs.length >= 37)
  assert.equal(new Set(locs).size, locs.length)
  for (const slug of slugs) assert.ok(locs.includes(`https://www.dorisglobal.com/guides/${slug}`), slug)
})

test('the price list and the 1,000 L guide link to the new guides', () => {
  const bySize = guide('water-tank-price-list').sections.find(({ heading }) => heading === 'Water tank price by size')
  const texts = bySize.blocks.filter((b) => b.type === 'p').map(({ text }) => text)
  for (const text of [
    'For size and weight, see the [500 litre guide](/guides/500-litre-water-tank).',
    'For size and weight, see the [2,000 litre guide](/guides/2000-litre-water-tank).',
  ]) assert.ok(texts.includes(text), text)
  // Each sentence follows its size's list.
  const blocks = bySize.blocks
  for (const [h3, text] of [['500 litre water tank price', '500-litre'], ['2,000 litre water tank price', '2000-litre']]) {
    const i = blocks.findIndex((b) => b.type === 'h3' && b.text === h3)
    assert.equal(blocks[i + 2].type, 'ul', h3)
    assert.ok(blocks[i + 3].text.includes(`/guides/${text}-water-tank`), h3)
  }
  const thousandTexts = strings(guide('1000-litre-water-tank-size-guide'))
  assert.ok(thousandTexts.includes(
    'See also the [500 litre guide](/guides/500-litre-water-tank) and the [2,000 litre guide](/guides/2000-litre-water-tank). For flats and larger buildings, see the [5,000 litre guide](/guides/5000-litre-water-tank).',
  ))
})

const built = (path) => join('.next', 'server', 'app', `${path}.html`)
const builtAvailable = existsSync(built('guides/500-litre-water-tank'))
const decode = (s) => s.replace(/<!-- -->/g, '').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"')

test('built pages: the two guides, footer links and the price list', { skip: !builtAvailable && 'no build' }, () => {
  for (const data of approved) {
    const html = readFileSync(built(`guides/${data.slug}`), 'utf8')
    assert.equal(decode(html.match(/<title>([^<]*)<\/title>/)[1]), data.metaTitle, data.slug)
    const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => decode(m[1].replace(/<[^>]+>/g, '')).trim())
    assert.deepEqual(h1s, [data.title], data.slug)
    assert.match(html, new RegExp(`<link rel="canonical" href="[^"]*/guides/${data.slug}"`), data.slug)
    assert.equal((html.match(/<table[\s>]/g) ?? []).length, 6, data.slug)
    const graph = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, j]) => [JSON.parse(j)].flatMap((d) => d['@graph'] ?? [d]))
    const types = graph.map((node) => node['@type'])
    assert.ok(types.includes('Article') && types.includes('BreadcrumbList'), data.slug)
    const faqPage = graph.find((node) => node['@type'] === 'FAQPage')
    assert.deepEqual(faqPage.mainEntity.map(({ name, acceptedAnswer }) => [name, acceptedAnswer.text]), data.faqs.map(({ question, answer }) => [question, answer]), data.slug)
  }
  for (const page of ['index', 'products/cool-tank', 'ml/products/easy-clean-tank', 'water-tanks/kannur', 'guides/water-tank-price-list']) {
    const html = readFileSync(built(page), 'utf8')
    for (const [href, label] of [['/guides/500-litre-water-tank', '500 L tank guide'], ['/guides/2000-litre-water-tank', '2,000 L tank guide']]) {
      assert.ok(html.includes(`href="${href}"`) && html.includes(label), `${page}: ${href}`)
    }
  }
  assert.equal((readFileSync(built('guides/water-tank-price-list'), 'utf8').match(/<table[\s>]/g) ?? []).length, 4)
})
