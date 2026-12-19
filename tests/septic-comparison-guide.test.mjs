import assert from 'node:assert/strict'
import { join } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'

// GEO-051 · 0.5. Compile the guide and product data first:
// node node_modules/typescript/bin/tsc lib/guides.ts lib/products.ts --module commonjs --target ES2022 --outDir $env:GEO051S_TEST_BUILD --skipLibCheck --strict
const compiled = process.env.GEO051S_TEST_BUILD
const load = async (name) => (await import(pathToFileURL(join(compiled, `${name}.js`)).href)).default
const { guides } = await load('guides')
const prices = await load('price-list')
const { products } = await load('products')

const guide = guides.find(({ slug }) => slug === 'plastic-vs-concrete-septic-tank')
const blocks = guide.sections.flatMap(({ blocks }) => blocks)
/** Link markup removed: '[UGS 4](/products/x)' → 'UGS 4'. */
const plain = (text) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
const bodyTexts = [
  guide.shortAnswer,
  ...blocks.flatMap((block) => (block.type === 'p' ? [block.text] : block.type === 'ul' ? block.items : [])),
  ...guide.faqs.map(({ answer }) => answer),
].map(plain)
const allText = [
  guide.metaTitle, guide.metaDescription, guide.title,
  ...guide.sections.flatMap(({ heading, blocks }) => [heading, ...blocks.flatMap((block) => {
    if (block.type === 'p') return [block.text]
    if (block.type === 'ul') return block.items
    if (block.type === 'table') return [block.caption, ...block.columns, ...block.rows.flat()]
    return []
  })]),
  guide.shortAnswer, ...guide.faqs.flatMap(({ question, answer }) => [question, answer]), guide.malayalamSummary, ...guide.sources,
].map(plain).join('\n')
const rupee = (n) => `₹${String(n).replace(/\B(?=(\d{3})+$)/, ',')}`

test('the guide exists with the approved title and six FAQs', () => {
  assert.ok(guide)
  assert.equal(guide.title, 'Plastic or concrete septic tank?')
  // GEO-057 · C4.2 added the PVC FAQ last; the price FAQ stays second.
  assert.equal(guide.faqs.length, 6)
  assert.equal(guide.faqs[1].question, 'What is the price of a DORIS septic tank?')
})

test('every ₹ figure is a septic price in lib/price-list.ts, and the table matches it', () => {
  const known = new Set(prices.septicPrices.map(({ price }) => rupee(price)))
  for (const figure of allText.match(/₹\d{1,3}(?:,\d{3})*/g)) assert.ok(known.has(figure), figure)
  const table = blocks.find(({ type }) => type === 'table')
  assert.deepEqual(table.rows.map((row) => [plain(row[0]), row[1], row[2]]), prices.septicPrices.map(({ model, dailyFlushes, price }) => [model, dailyFlushes, rupee(price)]))
  // The approved figures, written out independently.
  assert.deepEqual(table.rows.map((row) => row[2]), ['₹15,800', '₹18,700', '₹22,300', '₹17,500', '₹23,500', '₹27,700', '₹36,500'])
  assert.deepEqual(guide.faqs[1].answer.match(/₹[\d,]+/g), ['₹15,800', '₹36,500'])
  assert.deepEqual(guide.malayalamSummary.match(/₹[\d,]+/g), ['₹15,800', '₹36,500'])
})

test('the seven flush ranges match the product pages', () => {
  const variants = products.filter(({ category }) => category === 'septic-tank').flatMap(({ variants }) => variants)
  const fromProducts = Object.fromEntries(variants.map((v) => { const m = v.match(/^(\S+) flushes \((\w+(?: \d)?)\)$/); return [m[2], m[1]] }))
  const table = blocks.find(({ type }) => type === 'table')
  for (const row of table.rows) {
    const model = plain(row[0]).replace(/^(D Series|UG Series) /, '')
    assert.equal(row[1], fromProducts[model], model)
  }
  assert.equal(Object.keys(fromProducts).length, 7)
})

test('no claims words', () => {
  assert.doesNotMatch(allText, /warranty|guarantee|leak-?proof|crack|lifetime|maintenance-free|cheapest|lowest price|food-grade|anti-bacterial|\bbest\b/i)
  assert.doesNotMatch(allText, /\bISO\b/)
})

test('salt-resistant and saline appear only in sentences naming the UG Series', () => {
  const sentences = bodyTexts.flatMap((text) => text.split(/(?<=\.)\s+/))
  const salty = sentences.filter((s) => /salt-resistant|saline/i.test(s))
  assert.ok(salty.length >= 2)
  for (const s of salty) assert.match(s, /UG Series/, s)
})

test('no free or delivery wording', () => {
  assert.doesNotMatch(allText, /free|deliver/i)
})

test('the wet-ground items are the installation guide\'s, without "(steps 6 and 7)"', () => {
  const install = guides.find(({ slug }) => slug === 'septic-tank-installation-guide')
  const source = install.sections.find(({ heading }) => heading === 'Wet or coastal sites').blocks.find(({ type }) => type === 'ul').items
    .map((item) => item.replace(' (steps 6 and 7)', ''))
  const items = guide.sections.find(({ heading }) => heading.includes('wet ground')).blocks.find(({ type }) => type === 'ul').items
  assert.equal(items.length, 4)
  for (const item of items) assert.ok(source.includes(item), item)
})

test('the septic size guide links to the new guide', () => {
  const size = JSON.stringify(guides.find(({ slug }) => slug === 'septic-tank-size-guide'))
  assert.ok(size.includes('Deciding between plastic and concrete? See [plastic or concrete septic tank?](/guides/plastic-vs-concrete-septic-tank).'))
})
