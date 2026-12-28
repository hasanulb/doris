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
const thousandGuide = guides.find(({ slug }) => slug === '1000-litre-water-tank-size-guide')
const septicGuide = guides.find(({ slug }) => slug === 'septic-tank-size-guide')

/** Every text a guide shows, including table captions, headers and cells. */
function guideText(guide) {
  const blocks = guide.sections.flatMap(({ heading, blocks }) => [heading, ...blocks.flatMap((block) => {
    if (block.type === 'p' || block.type === 'h3') return [block.text]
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

// GEO-067 (Management, 21 Dec 2026): in Kannur and Kasaragod, DORIS delivers septic tanks only, direct and free within a
// week. That wording is allowed in exactly one FAQ answer per district; water-tank text still has no delivery wording.
const septicDeliveryAnswer = (name) =>
  `In ${name} district, DORIS tanks are supplied through the shops listed on this page. Call the shop to check it has the septic tank you need. DORIS also delivers septic tanks to ${name} district directly from its factory in Manjeri, free of charge, within a week of the order. Call DORIS on 095628 45000.`

test('Malappuram and Kozhikode say delivery is free across the district; no other district does, apart from the GEO-067 septic answer', () => {
  const district = (slug) => districts.find((d) => d.slug === slug)
  assert.equal(district('malappuram').deliveryNote, 'Delivery is free anywhere in Malappuram district.')
  assert.match(district('kozhikode').dealerLed.deliveryText, / Delivery is free anywhere in Kozhikode district\.$/)
  for (const d of districts.filter(({ slug }) => !['malappuram', 'kozhikode'].includes(slug))) {
    // Text values only: field names such as deliveryTowns are not page text.
    const values = (v) => (typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).flatMap(values) : [])
    for (const text of values(d).filter((t) => t !== septicDeliveryAnswer(d.name))) assert.doesNotMatch(text, /deliver|free/i, `${d.slug}: ${text}`)
    assert.equal(d.faqs.filter(({ answer }) => answer === septicDeliveryAnswer(d.name)).length, 1, d.slug)
    assert.deepEqual(d.deliveryTowns, [], d.slug)
  }
})

// GEO-057 · Phase 1.
const figures = (guide) => guideText(guide).flatMap((text) => text.match(/₹\d{1,3}(?:,\d{3})*/g) ?? [])
const sizeSection = () => priceList.sections.find(({ heading }) => heading === 'Water tank price by size')

test('GEO-057: the price list has seven size sub-headings, each with the lowest and highest Premium price', () => {
  const blocks = sizeSection().blocks
  const headings = blocks.filter(({ type }) => type === 'h3').map(({ text }) => text)
  assert.deepEqual(headings, ['500', '750', '1,000', '1,500', '2,000', '3,000', '5,000'].map((size) => `${size} litre water tank price`))
  for (const [index, row] of approved.premium.entries()) {
    const at = blocks.findIndex(({ type, text }) => type === 'h3' && text === headings[index])
    const prices4 = row.slice(1)
    assert.equal(
      blocks[at + 1].text,
      `A DORIS Premium ${row[0].replace(' L', '')} L overhead water tank costs from ${rupee(Math.min(...prices4))} to ${rupee(Math.max(...prices4))}, including GST.`,
    )
    assert.equal(blocks[at + 2].type, 'ul')
  }
  const names = priceList.sections.map(({ heading }) => heading)
  assert.ok(names.indexOf('Easy Clean 5 Layer') < names.indexOf('Water tank price by size'))
  assert.equal(names.indexOf('Water tank price by size') + 1, names.indexOf('Septic tank price'))
})

test('GEO-057: price list title and the 500 L, 2,000 L and septic FAQs', () => {
  assert.equal(priceList.metaTitle, 'Water Tank Price in Kerala: 500 L to 5,000 L Price List | DORIS') // GEO-072
  assert.equal(priceList.metaDescription, 'Water tank prices in Kerala from DORIS, including GST: 500 L from ₹3,481, 1,000 L from ₹6,962, 5,000 L from ₹34,500. DORIS factory prices from 1 December 2026; prices at shops can differ.')
  assert.equal(priceList.h1, 'DORIS water tank and septic tank price list, Kerala')
  assert.equal(priceList.title, 'DORIS water tank and septic tank price list')
  assert.equal(priceList.faqs.length, 8)
  assert.deepEqual(priceList.faqs.slice(5).map(({ question }) => question), [
    'What is the price of a 500 litre water tank?',
    'What is the price of a 2,000 litre water tank?',
    'What is the price of a DORIS septic tank?',
  ])
  assert.deepEqual(priceList.faqs[5].answer.match(/₹[\d,]+/g), ['₹4,425', '₹3,481', '₹3,658', '₹4,591'])
  assert.deepEqual(priceList.faqs[6].answer.match(/₹[\d,]+/g), ['₹17,700', '₹13,924', '₹14,632', '₹15,250'])
  const septic = priceList.sections.find(({ heading }) => heading === 'Septic tank price').blocks[0].text
  assert.equal(septic, 'A DORIS septic tank costs from ₹15,800 for the D Series D3 to ₹36,500 for the UG Series UGS 4, including GST.')
})

test('GEO-057: the 1,000 L guide shows only 1,000 L prices, as factory prices, with no free or delivery wording', () => {
  const known = new Set([
    ...Object.values(prices.premiumPrices.find(({ litres }) => litres === 1000)).slice(1),
    ...prices.otherTankPrices.map(({ litres1000 }) => litres1000),
    ...prices.easyCleanPrices.map(({ price }) => price),
  ].map(rupee))
  const found = figures(thousandGuide)
  assert.ok(found.length >= 14)
  for (const figure of found) assert.ok(known.has(figure), figure)
  const text = guideText(thousandGuide).map(plain).join('\n')
  assert.match(text, /DORIS factory prices/)
  assert.doesNotMatch(text, /\bfree\b|deliver|comes with its lid/i)
  assert.equal(thousandGuide.metaTitle, '1,000 Litre Water Tank: Price, Size and Weight | DORIS')
  assert.equal(thousandGuide.faqs[0].question, 'What is the price of a 1,000 litre water tank?')
  const table = tables(thousandGuide).at(-1)
  assert.deepEqual(table.rows.map((row) => row[1]), ['₹6,962', '₹7,316', '₹8,307', '₹8,850', '₹10,000', '₹10,000', '₹11,564', '₹18,700'])
})

test('GEO-057: the septic size guide shows septic prices as factory prices, excluding installation', () => {
  const known = new Set(prices.septicPrices.map(({ price }) => rupee(price)))
  const found = figures(septicGuide)
  assert.ok(found.length >= 7)
  for (const figure of found) assert.ok(known.has(figure), figure)
  const text = guideText(septicGuide).map(plain).join('\n')
  assert.match(text, /DORIS factory prices/)
  assert.match(text, /do not include installation or excavation/)
  // "300 mm of free space above the liquid" is IS 2470 sizing text, not a price claim.
  assert.doesNotMatch(text, /\bfree\b(?! space)|deliver/i)
  assert.deepEqual(tables(septicGuide).at(-1).rows.map((row) => row[2]), asCells(approved.septic).map((row) => row[2]))
})

test('GEO-057: no guide still tells the reader to call for the price instead of showing it', () => {
  for (const guide of guides) {
    for (const text of guideText(guide)) assert.doesNotMatch(text, /for current prices and availability/, guide.slug)
  }
})
