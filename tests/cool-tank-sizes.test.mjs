import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'

// GEO-059: the Cool Tank's two sizes on its English and Malayalam product pages. Compile the data first:
// node node_modules/typescript/bin/tsc lib/products.ts lib/products-ml.ts lib/price-list.ts --module commonjs --target ES2022 --outDir $env:GEO059_TEST_BUILD --skipLibCheck --strict
// After `npm run build`, the checks also run on the built pages.
const compiled = process.env.GEO059_TEST_BUILD
const load = async (name) => (await import(pathToFileURL(join(compiled, `${name}.js`)).href)).default
const { products, sizeSummary } = await load('products')
const { mlProducts } = await load('products-ml')
const { productPrices } = await load('price-list')

const product = (slug) => products.find((p) => p.slug === slug)
const ml = (slug) => mlProducts.find((p) => p.slug === slug)
const sizeLine = { type: 'inline', heading: 'ലഭ്യമായ അളവുകൾ', text: '1,000, 1,500 ലിറ്റർ' }

test('the Cool Tank has 1,000 L and 1,500 L', () => {
  assert.deepEqual(product('cool-tank').capacities, [1000, 1500])
  assert.equal(sizeSummary(product('cool-tank')), '1,000 L and 1,500 L')
})

test('no other product sizes changed', () => {
  const seven = [500, 750, 1000, 1500, 2000, 3000, 5000]
  const expected = {
    'overhead-water-tank': seven,
    'black-2-layer-tank': seven,
    'blue-2-layer-tank': seven,
    'easy-clean-tank': [1000],
    'four-layer-foam-tank': [1000, 1500],
    'capsule-tank': [1000, 1500],
  }
  for (const [slug, capacities] of Object.entries(expected)) assert.deepEqual(product(slug).capacities, capacities, slug)
  assert.equal(product('septic-tank').variants.length, 3)
  assert.equal(product('septic-tank-ug-series').variants.length, 4)
  assert.equal(product('septic-tank').capacities, undefined)
  assert.equal(product('septic-tank-ug-series').capacities, undefined)
})

test('the sizes agree with the prices', () => {
  assert.deepEqual(productPrices('cool-tank').map(({ label }) => label), ['1,000 L', '1,500 L'])
})

test('the Malayalam Cool Tank page has the size line, then the layer list', () => {
  const { blocks } = ml('cool-tank')
  assert.equal(blocks.length, 2)
  assert.deepEqual(blocks[0], sizeLine)
  assert.equal(blocks[1].type, 'ordered')
  assert.equal(blocks[1].items.length, 4)
})

test('nothing calls the Cool Tank insulated', () => {
  const text = JSON.stringify([product('cool-tank'), ml('cool-tank')])
  assert.ok(!/insulat/i.test(text))
  assert.ok(!text.includes('ഇൻസുലേ'))
})

const built = (path) => join('.next', 'server', 'app', `${path}.html`)
const builtAvailable = existsSync(built('products/cool-tank'))
const decode = (s) => s.replace(/<!-- -->/g, '').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"')
const visibleText = (html) =>
  decode(html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ')
const graph = (html) =>
  [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, json]) => [JSON.parse(json)].flatMap((d) => d['@graph'] ?? [d]))

test('built pages: sizes on the Cool Tank pages, and no "Ask DORIS for sizes"', { skip: !builtAvailable && 'no build' }, () => {
  const html = readFileSync(built('products/cool-tank'), 'utf8')
  assert.match(decode(html), /<dt[^>]*>Capacities<\/dt><dd[^>]*>1,000 L and 1,500 L<\/dd>/)
  const nodes = graph(html)
  const faqs = nodes.find((n) => n['@type'] === 'FAQPage').mainEntity
  assert.equal(faqs.length, 4)
  assert.equal(faqs[0].name, 'What capacities is the Cool Tank available in?')
  assert.equal(faqs[0].acceptedAnswer.text, 'It is available in 1,000 L, 1,500 L.')
  assert.equal(faqs[3].name, 'What is the price of the Cool Tank?')
  const productNode = nodes.find((n) => n['@type'] === 'Product')
  assert.equal(productNode.additionalProperty.find((p) => p.name === 'Available sizes').value, '1,000 L and 1,500 L')
  assert.deepEqual(productNode.offers, {
    '@type': 'Offer', name: 'Cool Tank, 1,000 L', price: 10000, priceCurrency: 'INR', availability: 'https://schema.org/InStock', url: 'https://www.dorisglobal.com/products/cool-tank',
  })
  assert.ok(visibleText(html).includes('₹10,000 for 1,000 L and ₹15,000 for 1,500 L, including GST.'))

  const mlText = visibleText(readFileSync(built('ml/products/cool-tank'), 'utf8'))
  assert.ok(mlText.includes('ലഭ്യമായ അളവുകൾ'))
  assert.ok(mlText.includes('1,000, 1,500 ലിറ്റർ'))
  assert.ok(!mlText.includes('₹'))

  for (const path of ['index', 'products', ...products.map((p) => `products/${p.slug}`)]) {
    assert.ok(!readFileSync(built(path), 'utf8').includes('Ask DORIS for sizes'), path)
  }
})
