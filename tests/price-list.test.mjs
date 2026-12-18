import assert from 'node:assert/strict'
import { join } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'

// GEO-051 · 0.3. Compile the guide and product data first:
// node node_modules/typescript/bin/tsc lib/guides.ts lib/products.ts --module commonjs --target ES2022 --outDir $env:GEO051P_TEST_BUILD --skipLibCheck --strict
const compiled = process.env.GEO051P_TEST_BUILD
const load = async (name) => (await import(pathToFileURL(join(compiled, `${name}.js`)).href)).default
const { guides } = await load('guides')
const prices = await load('price-list')
const { products } = await load('products')
const { districts } = await load('districts')

const priceList = guides.find(({ slug }) => slug === 'water-tank-price-list')
const fiveThousand = guides.find(({ slug }) => slug === '5000-litre-water-tank')

/** Every text a guide shows, including table captions, headers and cells. */
function guideText(guide) {
  const blocks = guide.sections.flatMap(({ heading, blocks }) => [heading, ...blocks.flatMap((block) => {
    if (block.type === 'p') return [block.text]
    if (block.type === 'ul') return block.items
    if (block.type === 'ol') return block.items.flatMap(({ text, items = [] }) => [text, ...items])
    if (block.type === 'table') return [block.caption, ...block.columns, ...block.rows.flat()]
    if (block.type === 'img') return block.images.flatMap(({ alt, caption }) => [alt, caption])
    return []
  })])
  return [
    guide.metaTitle, guide.metaDescription, guide.title, guide.shortAnswer, ...blocks,
    ...guide.faqs.flatMap(({ question, answer }) => [question, answer]),
    guide.malayalamSummary ?? '', ...guide.sources,
  ]
}

/** Link markup removed: '[Kozhikode](/water-tanks/kozhikode)' → 'Kozhikode'. */
const plain = (text) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
const tables = (guide) => guide.sections.flatMap(({ blocks }) => blocks).filter(({ type }) => type === 'table')
const rupee = (n) => `₹${String(n).replace(/\B(?=(\d{3})+$)/, ',')}`

// The approved table (growth/GEO-051/GEO-051_price_table_final.md), written out independently of lib/price-list.ts.
const approved = {
  premium: [
    ['500 L', 4425, 3481, 3658, 4591],
    ['750 L', 6638, 5222, 5487, 6447],
    ['1,000 L', 8850, 6962, 7316, 8307],
    ['1,500 L', 13275, 10443, 10974, 12215],
    ['2,000 L', 17700, 13924, 14632, 15250],
    ['3,000 L', 26550, 20886, 21948, 22467],
    ['5,000 L', 39500, 34500, 35500, 35500],
  ],
  other: [
    ['Premium Capsule 3 Layer, White', 11564, 17346],
    ['Premium 4 Layer Foam (50 mm PUF), White', 10000, 16800],
    ['Cool Tank, 4 layer, White', 10000, 15000],
  ],
  easyClean: [['2.5 ft', 18700], ['4 ft', 20650], ['6 ft', 23000]],
  septic: [
    ['D Series D3', '15–20', 15800], ['D Series D2', '25–35', 18700], ['D Series D1', '35–45', 22300],
    ['UG Series UGS 1', '25–30', 17500], ['UG Series UGS 2', '35–45', 23500],
    ['UG Series UGS 3', '55–65', 27700], ['UG Series UGS 4', '70–80', 36500],
  ],
}
const asCells = (rows) => rows.map((row) => row.map((cell) => (typeof cell === 'number' ? rupee(cell) : cell)))

test('the four price tables show exactly the approved prices', () => {
  const [premium, other, easyClean, septic] = tables(priceList)
  assert.equal(tables(priceList).length, 4)
  assert.deepEqual(premium.rows, asCells(approved.premium))
  assert.deepEqual(other.rows, asCells(approved.other))
  assert.deepEqual(easyClean.rows, asCells(approved.easyClean))
  assert.deepEqual(septic.rows, asCells(approved.septic))
})

test('every ₹ figure on the price list page comes from lib/price-list.ts', () => {
  const known = new Set([
    ...prices.premiumPrices.flatMap(({ threeLayerWhite, twoLayerBlack, twoLayerBlue, twoLayerBrown }) => [threeLayerWhite, twoLayerBlack, twoLayerBlue, twoLayerBrown]),
    ...prices.otherTankPrices.flatMap(({ litres1000, litres1500 }) => [litres1000, litres1500]),
    ...prices.easyCleanPrices.map(({ price }) => price),
    ...prices.septicPrices.map(({ price }) => price),
  ].map(rupee))
  const found = guideText(priceList).flatMap((text) => text.match(/₹\d{1,3}(?:,\d{3})*/g) ?? [])
  assert.ok(found.length > 40)
  for (const figure of found) assert.ok(known.has(figure), figure)
})

test('the 5,000 L prices match the 5,000 L guide, whose prices are unchanged', () => {
  const guideTable = tables(fiveThousand).find(({ caption }) => caption.startsWith('DORIS 5,000 L prices'))
  assert.deepEqual(guideTable.rows.map((row) => row[2]), ['₹39,500', '₹34,500', '₹35,500'])
  const row = prices.premiumPrices.find(({ litres }) => litres === 5000)
  assert.equal(rupee(row.threeLayerWhite), guideTable.rows[0][2])
  assert.equal(rupee(row.twoLayerBlack), guideTable.rows[1][2])
  assert.equal(rupee(row.twoLayerBlue), guideTable.rows[2][2])
  assert.equal(rupee(row.twoLayerBrown), guideTable.rows[2][2], 'Blue or Brown share a row in the 5,000 L guide')
})

test('no Ernakulam, and free delivery only in Malappuram and Kozhikode, in any guide', () => {
  for (const guide of guides) {
    for (const text of guideText(guide).map(plain)) {
      assert.doesNotMatch(text, /Ernakulam/i, `${guide.slug}: ${text}`)
      for (const sentence of text.match(/[^.;?]*free[^.;?]*[.;?]?/gi) ?? []) {
        // Questions such as "Is delivery free?" make no claim; their answers are checked.
        if (!/deliver/i.test(sentence) || sentence.endsWith('?')) continue
        assert.match(sentence, /Malappuram and Kozhikode districts/, `${guide.slug}: ${sentence}`)
        const named = districts.map(({ name }) => name).filter((name) => sentence.includes(name))
        assert.deepEqual(named.filter((name) => !['Malappuram', 'Kozhikode'].includes(name)), [], `${guide.slug}: ${sentence}`)
      }
    }
  }
})

test('no guarantee, warranty, food-grade, ISO or price-comparison wording on the price list page', () => {
  for (const text of guideText(priceList)) {
    assert.doesNotMatch(text, /guarantee|warrant|food[- ]grade|\bISO\b|lowest|cheapest|best price|\brating\b|\bstars?\b/i, text)
  }
})

test('the price list links to existing product pages and lists every district page', () => {
  const slugs = new Set(products.map(({ slug }) => slug))
  const links = guideText(priceList).flatMap((text) => [...text.matchAll(/\]\((\/[^)]+)\)/g)].map((m) => m[1]))
  for (const href of links.filter((h) => h.startsWith('/products/'))) assert.ok(slugs.has(href.slice('/products/'.length)), href)
  for (const { slug } of districts) assert.ok(links.includes(`/water-tanks/${slug}`), slug)
  assert.ok(links.includes('/guides/5000-litre-water-tank'))
})

test('product pages name the Easy Clean stand heights and the extra colours', () => {
  const product = (slug) => products.find((p) => p.slug === slug)
  const easyClean = product('easy-clean-tank')
  assert.ok(easyClean.merits.includes('Supplied with a dedicated support stand, in 2.5 ft, 4 ft or 6 ft heights.'))
  assert.ok(easyClean.faqs.some(({ answer }) => answer.includes('The stand comes in three heights: 2.5 ft, 4 ft and 6 ft.')))
  assert.match(product('overhead-water-tank').description, /The same tank is also made in yellow, in all seven sizes\.$/)
  assert.match(product('blue-2-layer-tank').description, /The Premium 2 Layer is also made in brown, in all seven sizes\.$/)
})

test('Malappuram and Kozhikode say delivery is free across the district; no other district does', () => {
  const district = (slug) => districts.find((d) => d.slug === slug)
  assert.equal(district('malappuram').deliveryNote, 'Delivery is free anywhere in Malappuram district.')
  assert.match(district('kozhikode').dealerLed.deliveryText, / Delivery is free anywhere in Kozhikode district\.$/)
  for (const d of districts.filter(({ slug }) => !['malappuram', 'kozhikode'].includes(slug))) {
    // Text values only: field names such as deliveryTowns are not page text.
    const values = (v) => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(values) : [])
    for (const text of values(d)) assert.doesNotMatch(text, /deliver|free/i, `${d.slug}: ${text}`)
    assert.deepEqual(d.deliveryTowns, [], d.slug)
  }
})
