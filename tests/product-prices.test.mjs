import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'

// GEO-058: prices on the nine English product pages. Compile the data first:
// node node_modules/typescript/bin/tsc lib/price-list.ts --module commonjs --target ES2022 --outDir $env:GEO058_TEST_BUILD --skipLibCheck --strict
// After `npm run build`, the checks also run on the built pages.
const compiled = process.env.GEO058_TEST_BUILD
const load = async (name) => (await import(pathToFileURL(join(compiled, `${name}.js`)).href)).default
const {
  premiumPrices, otherTankPrices, easyCleanPrices, septicPrices,
  productPrices, lowestProductPrice, productPriceSentence, productPriceFaqAnswer, factoryPriceNote, septicExclusionNote,
} = await load('price-list')

const phone = '+91 95628 45000'

// The C1 table of the ticket, written out independently of the price arrays.
const expected = {
  'overhead-water-tank': [['500 L', 4425], ['750 L', 6638], ['1,000 L', 8850], ['1,500 L', 13275], ['2,000 L', 17700], ['3,000 L', 26550], ['5,000 L', 39500]],
  'black-2-layer-tank': [['500 L', 3481], ['750 L', 5222], ['1,000 L', 6962], ['1,500 L', 10443], ['2,000 L', 13924], ['3,000 L', 20886], ['5,000 L', 34500]],
  'blue-2-layer-tank': [['500 L', 3658], ['750 L', 5487], ['1,000 L', 7316], ['1,500 L', 10974], ['2,000 L', 14632], ['3,000 L', 21948], ['5,000 L', 35500]],
  'cool-tank': [['1,000 L', 10000], ['1,500 L', 15000]],
  'four-layer-foam-tank': [['1,000 L', 10000], ['1,500 L', 16800]],
  'capsule-tank': [['1,000 L', 11564], ['1,500 L', 17346]],
  'easy-clean-tank': [['2.5 ft stand', 18700], ['4 ft stand', 20650], ['6 ft stand', 23000]],
  'septic-tank': [['D3', 15800], ['D2', 18700], ['D1', 22300]],
  'septic-tank-ug-series': [['UGS 1', 17500], ['UGS 2', 23500], ['UGS 3', 27700], ['UGS 4', 36500]],
}
const slugs = Object.keys(expected)
const septicSlugs = ['septic-tank', 'septic-tank-ug-series']

// The C2 table.
const sentences = {
  'overhead-water-tank': 'From ₹4,425 for 500 L to ₹39,500 for 5,000 L, including GST.',
  'black-2-layer-tank': 'From ₹3,481 for 500 L to ₹34,500 for 5,000 L, including GST.',
  'blue-2-layer-tank': 'From ₹3,658 for 500 L to ₹35,500 for 5,000 L, including GST.',
  'capsule-tank': '₹11,564 for 1,000 L and ₹17,346 for 1,500 L, including GST.',
  'four-layer-foam-tank': '₹10,000 for 1,000 L and ₹16,800 for 1,500 L, including GST.',
  'cool-tank': '₹10,000 for 1,000 L and ₹15,000 for 1,500 L, including GST.',
  'easy-clean-tank': 'From ₹18,700 with a 2.5 ft stand to ₹23,000 with a 6 ft stand, including GST.',
  'septic-tank': 'From ₹15,800 for the D3 (15–20 flushes a day) to ₹22,300 for the D1 (35–45 flushes a day), including GST.',
  'septic-tank-ug-series': 'From ₹17,500 for the UGS 1 (25–30 flushes a day) to ₹36,500 for the UGS 4 (70–80 flushes a day), including GST.',
}

// The C4 table.
const offers = {
  'overhead-water-tank': ['Doris Premium 3 Layer - White, 500 L', 4425],
  'black-2-layer-tank': ['Doris Premium 2 Layer - Black, 500 L', 3481],
  'blue-2-layer-tank': ['Doris Premium 2 Layer - Blue, 500 L', 3658],
  'capsule-tank': ['Doris Premium Capsule 3 Layer - White, 1,000 L', 11564],
  'four-layer-foam-tank': ['Doris Premium 4 Layer Foam tank - White, 1,000 L', 10000],
  'cool-tank': ['Cool Tank, 1,000 L', 10000],
  'easy-clean-tank': ['DORIS Easy Clean 5-Layer Water Tank, 2.5 ft stand', 18700],
  'septic-tank': ['Doris Premium Heavy Duty Septic Tanks - D Series, D3', 15800],
  'septic-tank-ug-series': ['Doris Premium Septic Tank - UG Series, UGS 1', 17500],
}

// FAQ counts on main before GEO-058 (C3): they must not change.
const faqCounts = {
  'overhead-water-tank': 5, 'black-2-layer-tank': 5, 'blue-2-layer-tank': 5, 'cool-tank': 4 /* GEO-059 added the capacities question */, 'four-layer-foam-tank': 4,
  'capsule-tank': 6, 'easy-clean-tank': 8, 'septic-tank': 6, 'septic-tank-ug-series': 6,
}

const listed = new Set([
  ...premiumPrices.flatMap(({ threeLayerWhite, twoLayerBlack, twoLayerBlue, twoLayerBrown }) => [threeLayerWhite, twoLayerBlack, twoLayerBlue, twoLayerBrown]),
  ...otherTankPrices.flatMap(({ litres1000, litres1500 }) => [litres1000, litres1500]),
  ...easyCleanPrices.map(({ price }) => price),
  ...septicPrices.map(({ price }) => price),
])
const rupee = (n) => `₹${String(n).replace(/\B(?=(\d{3})+$)/, ',')}`

test('productPrices returns the C1 entries for the nine pages, each a figure in the price arrays', () => {
  for (const slug of slugs) {
    assert.deepEqual(productPrices(slug).map(({ label, price }) => [label, price]), expected[slug], slug)
  }
  const premium = { 'overhead-water-tank': 'threeLayerWhite', 'black-2-layer-tank': 'twoLayerBlack', 'blue-2-layer-tank': 'twoLayerBlue' }
  for (const [slug, column] of Object.entries(premium)) {
    assert.deepEqual(productPrices(slug).map(({ price }) => price), premiumPrices.map((row) => row[column]), slug)
  }
  const other = { 'capsule-tank': 'Premium Capsule 3 Layer, White', 'four-layer-foam-tank': 'Premium 4 Layer Foam (50 mm PUF), White', 'cool-tank': 'Cool Tank, 4 layer, White' }
  for (const [slug, name] of Object.entries(other)) {
    const row = otherTankPrices.find((r) => r.name === name)
    assert.deepEqual(productPrices(slug).map(({ price }) => price), [row.litres1000, row.litres1500], slug)
  }
  assert.deepEqual(productPrices('easy-clean-tank').map(({ price }) => price), easyCleanPrices.map(({ price }) => price))
  assert.deepEqual(productPrices('septic-tank').map(({ price }) => price), septicPrices.filter(({ model }) => model.startsWith('D Series')).map(({ price }) => price))
  assert.deepEqual(productPrices('septic-tank-ug-series').map(({ price }) => price), septicPrices.filter(({ model }) => model.startsWith('UG Series')).map(({ price }) => price))
})

test('GEO-065: no Offer describes a made-to-order 5,000 L tank', () => {
  for (const slug of Object.keys(expected)) {
    assert.ok(!lowestProductPrice(slug).label.includes('5,000 L'), slug)
    assert.ok(!offers[slug][0].includes('5,000 L'), slug)
  }
})

test('an unknown slug has no prices', () => {
  assert.deepEqual(productPrices('unknown-tank'), [])
  assert.deepEqual(productPrices(''), [])
  for (const name of ['constructor', 'toString', '__proto__', 'hasOwnProperty']) {
    assert.deepEqual(productPrices(name), [], name)
    assert.equal(productPriceSentence(name), undefined, name)
  }
  assert.equal(productPriceSentence('unknown-tank'), undefined)
  assert.equal(productPriceFaqAnswer('unknown-tank', phone), undefined)
})

test('the nine price sentences read exactly as in the ticket', () => {
  for (const slug of slugs) assert.equal(productPriceSentence(slug), sentences[slug], slug)
})

test('the price FAQ answers', () => {
  for (const slug of slugs) {
    const exclusion = septicSlugs.includes(slug) ? ' Installation and excavation are not included.' : ''
    assert.equal(
      productPriceFaqAnswer(slug, phone),
      `${sentences[slug]} These are DORIS factory prices; prices at shops can differ.${exclusion} Prices can change; call or WhatsApp DORIS on +91 95628 45000 to confirm before ordering.`,
      slug,
    )
  }
})

test('text added by GEO-058 has none of the banned words', () => {
  const added = [
    ...slugs.map(productPriceSentence),
    `${factoryPriceNote} The DORIS price list has every size and model.`,
    `${factoryPriceNote} ${septicExclusionNote} The DORIS price list has every size and model.`,
    ...slugs.map((slug) => productPriceFaqAnswer(slug, phone)),
  ]
  assert.equal(added.length, 20)
  for (const text of added) assert.doesNotMatch(text, /free|deliver|lowest|cheapest|best price|guarantee|warrant/i, text)
})

const built = (path) => join('.next', 'server', 'app', `${path}.html`)
const builtAvailable = existsSync(built('products/overhead-water-tank'))
const decode = (s) => s.replace(/<!-- -->/g, '').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"')
const visibleText = (html) =>
  decode(html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<!-- -->/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ')
const jsonLd = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(([, json]) => json)

test('built pages: Price block, Offer, price FAQ; nothing on the Malayalam pages', { skip: !builtAvailable && 'no build' }, () => {
  for (const slug of slugs) {
    const html = readFileSync(built(`products/${slug}`), 'utf8')
    const text = visibleText(html)
    const septic = septicSlugs.includes(slug)
    assert.ok(text.includes(sentences[slug]), slug)
    const note = `These are DORIS factory prices; prices at shops can differ.${septic ? ' Installation and excavation are not included.' : ''} The DORIS price list has every size and model.`
    assert.ok(text.includes(note), slug)
    assert.equal(text.includes('Installation and excavation are not included.'), septic, slug)
    const priceH2 = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].filter(([, inner]) => inner.replace(/<[^>]+>/g, '').trim() === 'Price')
    assert.equal(priceH2.length, 1, slug)

    // The Price block links to the price list.
    const block = html.slice(html.indexOf('id="price-heading"'))
    const blockEnd = block.indexOf('</section>')
    assert.match(block.slice(0, blockEnd), /href="\/guides\/water-tank-price-list"/, slug)

    // Every ₹ figure on the page comes from lib/price-list.ts.
    for (const figure of decode(html).match(/₹\d{1,3}(?:,\d{3})*/g) ?? []) {
      assert.ok([...listed].some((n) => rupee(n) === figure), `${slug}: ${figure}`)
    }

    const scripts = jsonLd(html)
    for (const json of scripts) {
      for (const banned of ['AggregateOffer', 'ProductGroup', 'hasVariant', 'aggregateRating', '"review"', 'priceValidUntil', 'shippingDetails', 'hasMerchantReturnPolicy']) {
        assert.ok(!json.includes(banned), `${slug}: ${banned}`)
      }
    }
    const graph = scripts.flatMap((json) => [JSON.parse(json)].flatMap((d) => d['@graph'] ?? [d]))
    const productNode = graph.find((node) => node['@type'] === 'Product')
    assert.deepEqual(productNode.offers, {
      '@type': 'Offer',
      name: offers[slug][0],
      price: offers[slug][1],
      priceCurrency: 'INR',
      availability: 'https://schema.org/InStock', // GEO-065
      url: `https://www.dorisglobal.com/products/${slug}`,
    }, slug)
    // GEO-065: the 5,000 L tanks are made to order, so an Offer marked InStock must never describe one.
    assert.ok(!productNode.offers.name.includes('5,000 L'), `${slug}: ${productNode.offers.name}`)
    assert.equal(graph.filter((node) => node.offers).length, 1, slug)

    const faqPage = graph.find((node) => node['@type'] === 'FAQPage')
    const questions = faqPage.mainEntity.map(({ name }) => name)
    assert.equal(questions.length, faqCounts[slug], slug)
    assert.match(questions.at(-1), /^What is the price of the .+\?$/, slug)
    assert.ok(!questions.some((q) => /How do I get a price/.test(q)), slug)
    assert.ok(!text.includes('How do I get a price'), slug)
    assert.ok(text.includes(questions.at(-1)), slug)
  }
  for (const slug of slugs) {
    const html = readFileSync(built(`ml/products/${slug}`), 'utf8')
    assert.ok(!decode(html).includes('₹'), slug)
    assert.ok(!html.includes('"offers"'), slug)
  }
})
