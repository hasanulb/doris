import assert from 'node:assert/strict'
import { join } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'

// GEO-051 · 0.4. Compile the guide data first:
// node node_modules/typescript/bin/tsc lib/guides.ts --module commonjs --target ES2022 --outDir $env:GEO051W_TEST_BUILD --skipLibCheck --strict
const compiled = process.env.GEO051W_TEST_BUILD
const load = async (name) => (await import(pathToFileURL(join(compiled, `${name}.js`)).href)).default
const { guides } = await load('guides')
const prices = await load('price-list')
const { districts } = await load('districts')

const guide = guides.find(({ slug }) => slug === 'which-water-tank-to-buy')
const blocks = guide.sections.flatMap(({ blocks }) => blocks)
const tables = blocks.filter(({ type }) => type === 'table')

/** Every text the guide shows, including table captions, headers and cells. */
const pageText = [
  guide.metaTitle, guide.metaDescription, guide.title, guide.shortAnswer,
  ...guide.sections.flatMap(({ heading, blocks }) => [heading, ...blocks.flatMap((block) => {
    if (block.type === 'p') return [block.text]
    if (block.type === 'ul') return block.items
    if (block.type === 'table') return [block.caption, ...block.columns, ...block.rows.flat()]
    return []
  })]),
  ...guide.faqs.flatMap(({ question, answer }) => [question, answer]),
  guide.malayalamSummary, ...guide.sources,
]
/** Link markup removed: '[Cool Tank](/products/cool-tank)' → 'Cool Tank'. */
const plain = (text) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
const allText = pageText.map(plain).join('\n')
const rupee = (n) => `₹${String(n).replace(/\B(?=(\d{3})+$)/, ',')}`

test('the guide exists with the approved title and address', () => {
  assert.ok(guide)
  assert.equal(guide.title, 'Which water tank should I buy?')
  assert.equal(guide.faqs.length, 4)
  assert.ok(guide.malayalamSummary.startsWith('വീടിന് ഏത് വാട്ടർ ടാങ്ക്'))
})

test('every ₹ figure on the page is a price in lib/price-list.ts', () => {
  const known = new Set([
    ...prices.premiumPrices.flatMap(({ threeLayerWhite, twoLayerBlack, twoLayerBlue, twoLayerBrown }) => [threeLayerWhite, twoLayerBlack, twoLayerBlue, twoLayerBrown]),
    ...prices.otherTankPrices.flatMap(({ litres1000, litres1500 }) => [litres1000, litres1500]),
    ...prices.easyCleanPrices.map(({ price }) => price),
  ].map(rupee))
  const found = allText.match(/₹\d{1,3}(?:,\d{3})*/g)
  assert.ok(found.length >= 10)
  for (const figure of found) assert.ok(known.has(figure), figure)
})

test('the range table shows each tank\'s 1,000 L price from lib/price-list.ts', () => {
  const range = tables.find(({ columns }) => columns.includes('1,000 L price'))
  const p = prices.premiumPrices.find(({ litres }) => litres === 1000)
  const other = (name) => prices.otherTankPrices.find((row) => row.name.startsWith(name)).litres1000
  const ec = prices.easyCleanPrices.map(({ price }) => price)
  assert.deepEqual(range.rows.map((row) => [plain(row[0]), row[4]]), [
    ['Premium 2 Layer', `Black ${rupee(p.twoLayerBlack)}, blue ${rupee(p.twoLayerBlue)}, brown ${rupee(p.twoLayerBrown)}`],
    ['Premium 3 Layer', rupee(p.threeLayerWhite)],
    ['Premium Capsule', rupee(other('Premium Capsule'))],
    ['Premium 4 Layer Foam', rupee(other('Premium 4 Layer Foam'))],
    ['Cool Tank', rupee(other('Cool Tank'))],
    ['Easy Clean', `${rupee(Math.min(...ec))} to ${rupee(Math.max(...ec))} with its stand, by stand height`],
  ])
  // The approved figures, written out independently.
  assert.match(range.rows[0][4], /₹6,962.*₹7,316.*₹8,307/)
  assert.deepEqual(range.rows.slice(1).map((row) => row[4].match(/₹[\d,]+/g)), [['₹8,850'], ['₹11,564'], ['₹10,000'], ['₹10,000'], ['₹18,700', '₹23,000']])
  const faq = guide.faqs.find(({ question }) => question.includes('2 layer or a 3 layer'))
  assert.deepEqual(faq.answer.match(/₹[\d,]+/g), ['₹6,962', '₹8,850'])
})

test('the sizing table follows people × 135 and × 200 and the smallest-size rule', () => {
  const sizing = tables.find(({ columns }) => columns[0] === 'People')
  const sizes = [500, 750, 1000, 1500, 2000, 3000, 5000]
  const smallest = (litres) => sizes.find((size) => size >= litres)
  const label = (litres) => `${String(litres).replace(/\B(?=(\d{3})+$)/, ',')} L`
  assert.deepEqual(sizing.rows, [2, 3, 4, 5, 6, 8].map((people) => [
    String(people), label(people * 135), label(people * 200), label(smallest(people * 135)), label(smallest(people * 270)),
  ]))
  // The ticket's table, written out independently.
  assert.deepEqual(sizing.rows.map((row) => row.slice(3)), [
    ['500 L', '750 L'], ['500 L', '1,000 L'], ['750 L', '1,500 L'], ['750 L', '1,500 L'], ['1,000 L', '2,000 L'], ['1,500 L', '3,000 L'],
  ])
})

test('no claims words', () => {
  assert.doesNotMatch(allText, /\bbest\b|No\. 1|cheapest|lowest|guarantee|warrant|food-grade|anti-bacterial|self-cleaning|leak-proof/i)
  assert.doesNotMatch(allText, /\bISO\b/)
})

test('no free or delivery wording of its own; deliver appears only in "delivery terms"', () => {
  assert.doesNotMatch(allText, /free/i)
  assert.deepEqual(allText.match(/deliver\w*(?: \w+)?/gi), ['delivery terms'])
})

test('the Cool Tank is never called insulated', () => {
  const coolItem = blocks.filter(({ type }) => type === 'ul').flatMap(({ items }) => items).find((item) => item.startsWith('[Cool Tank]'))
  const coolRow = tables.flatMap(({ rows }) => rows).find((row) => plain(row[0]) === 'Cool Tank')
  assert.ok(coolItem && coolRow)
  for (const text of [coolItem, ...coolRow, ...guide.faqs.flatMap(({ question, answer }) => [question, answer])]) {
    assert.doesNotMatch(text, /insulat/i, text)
  }
})

test('the guide lists every district page, as the price list does', () => {
  const list = blocks.filter(({ type }) => type === 'ul').at(-1)
  assert.deepEqual(list.items, districts.map(({ name, slug }) => `[Water tanks in ${name}](/water-tanks/${slug})`))
})

test('the price list links to the guide, and the 1,000 L guide gives the Cool Tank sizes', () => {
  const priceList = guides.find(({ slug }) => slug === 'water-tank-price-list')
  const priceText = priceList.sections.flatMap(({ blocks }) => blocks).filter(({ type }) => type === 'p').map(({ text }) => text).join('\n')
  assert.match(priceText, /\[5,000 litre guide\]\(\/guides\/5000-litre-water-tank\)\. Not sure which tank you need\? See \[which water tank should I buy\?\]\(\/guides\/which-water-tank-to-buy\)\./)
  const oneThousand = JSON.stringify(guides.find(({ slug }) => slug === '1000-litre-water-tank-size-guide'))
  assert.match(oneThousand, /The \[Cool Tank\]\(\/products\/cool-tank\) comes in 1,000 L and 1,500 L\./)
  assert.doesNotMatch(oneThousand, /not listed/)
})
