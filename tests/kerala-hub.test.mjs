import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'

// GEO-072: the /water-tanks/kerala page and the links to it. Compile the data first:
// node node_modules/typescript/bin/tsc lib/kerala-hub.ts --module commonjs --target ES2022 --outDir $env:GEO072_TEST_BUILD --skipLibCheck --strict
// (districts, dealers, prices, products and septic-tanks compile with it through the imports.)
// After `npm run build`, the checks also run on the built pages.
const compiled = process.env.GEO072_TEST_BUILD
const load = async (name) => (await import(pathToFileURL(join(compiled, `${name}.js`)).href)).default
const { keralaHub } = await load('kerala-hub')
const prices = await load('price-list')
const dealers = await load('district-dealers')
const { districts } = await load('districts')
const { products, premiumClaims } = await load('products')

const rupee = (n) => `₹${String(n).replace(/\B(?=(\d{3})+$)/, ',')}`
const plain = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
const strings = (value) =>
  typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(strings) : []
const texts = strings(keralaHub).map(plain)

const allSizes = '500, 750, 1,000, 1,500, 2,000, 3,000 and 5,000 L'
// The ticket's tables, written out independently of lib/.
const ticketTanks = [
  ['overhead-water-tank', 'Premium 3 Layer, White', allSizes, '₹4,425 (500 L)'],
  ['black-2-layer-tank', 'Premium 2 Layer, Black', allSizes, '₹3,481 (500 L)'],
  ['blue-2-layer-tank', 'Premium 2 Layer, Blue', allSizes, '₹3,658 (500 L)'],
  ['capsule-tank', 'Premium Capsule 3 Layer (low height)', '1,000 and 1,500 L', '₹11,564 (1,000 L)'],
  ['four-layer-foam-tank', 'Premium 4 Layer Foam', '1,000 and 1,500 L', '₹10,000 (1,000 L)'],
  ['cool-tank', 'Cool Tank', '1,000 and 1,500 L', '₹10,000 (1,000 L)'],
  ['easy-clean-tank', 'Easy Clean 5 Layer, with stand', '1,000 L', '₹18,700 (with 2.5 ft stand)'],
]
const ticketWhere = [
  ['malappuram', 'Malappuram', '34 DORIS dealers, and the factory in Manjeri', 'Delivery is free anywhere in Malappuram district.'],
  ['kozhikode', 'Kozhikode', '40 shops', 'Delivery is free anywhere in Kozhikode district.'],
  ['kannur', 'Kannur', '5 shops', 'Supplied through the shops listed on the Kannur page.'],
  ['kasaragod', 'Kasaragod', '17 shops', 'Supplied through the shops listed on the Kasaragod page.'],
]
const ticketFaqs = [
  ['What is the price of a 1,000 litre water tank in Kerala?', 'A DORIS Premium 1,000 L tank costs ₹6,962 for the 2 Layer Black, ₹7,316 for the 2 Layer Blue and ₹8,850 for the 3 Layer White, including GST. These are DORIS factory prices; prices at shops can differ.'],
  ['Where are DORIS water tanks made?', 'Made by DORIS in Manjeri, Kerala. The factory is in Malappuram district.'],
  ['What are DORIS water tanks made of?', 'The Premium 3 Layer and Premium 2 Layer tanks are moulded from 100% virgin, food-grade LLDPE, with a UV-stabilised outer layer.'],
  ['Does DORIS deliver water tanks anywhere in Kerala?', 'Delivery is free in Malappuram and Kozhikode districts. In Kannur and Kasaragod districts, DORIS tanks are supplied through the shops listed on those pages. For other districts, call or WhatsApp DORIS on 095628 45000.'],
  ['Which water tank should I buy for a house in Kerala?', 'It depends on the number of people, the roof space and how much sun the tank gets. The guide Which water tank should I buy? compares the DORIS water tanks.'],
]
const ticketParagraphs = [
  'DORIS is a water tank manufacturer in Kerala. It makes polyethylene (LLDPE) water tanks from 500 L to 5,000 L, and septic tanks, at its factory in Manjeri, in Malappuram district. A polyethylene tank is what most people call a plastic water tank.',
  'DORIS is an ISO 9001:2015 certified company. Its legal name is Bmart Buildco LLP, established in 2021.',
  'All prices include GST and apply from 1 December 2026. These are DORIS factory prices; prices at shops can differ. Prices can change; call or WhatsApp DORIS on 095628 45000 to confirm before ordering.',
  'Every water tank comes with its lid and its inlet, outlet and valve fittings. The Easy Clean also comes with its stand. The 5,000 L tank is made to order. Other sizes are kept in stock.',
  'See every size and price in the DORIS price list.',
  'DORIS does not list shops in other districts yet. Call or WhatsApp DORIS on 095628 45000 and the sales team will tell you how to get a tank where you are.',
  'DORIS also makes readymade plastic septic tanks in Manjeri: the D Series, for 15 to 45 flushes a day, from ₹15,800, and the three-chamber UG Series, for 25 to 80 flushes a day, from ₹17,500. Prices include GST. These are DORIS factory prices; prices at shops can differ. Septic tank prices do not include installation or excavation. Prices can change; call or WhatsApp DORIS on 095628 45000 to confirm before ordering. Septic tanks come with their lids and inlet and outlet fittings.',
  'See sizes, prices and where to buy on the septic tanks page.',
]

test('titles, tables, paragraphs and FAQs equal the ticket', () => {
  assert.equal(keralaHub.metaTitle, 'Water Tanks in Kerala: Sizes, Prices and Where to Buy | DORIS')
  assert.equal(keralaHub.metaDescription, 'DORIS makes water tanks from 500 L to 5,000 L in Manjeri, Kerala. See the range, DORIS factory prices, and 96 shops across four North Kerala districts.')
  assert.equal(keralaHub.title, 'Water tanks in Kerala, made by DORIS in Manjeri')
  assert.deepEqual(keralaHub.tanks.map(({ slug, name, sizes, price }) => [slug, name, sizes, price]), ticketTanks)
  assert.deepEqual(keralaHub.where.map(({ slug, name, shops, delivery }) => [slug, name, shops, delivery]), ticketWhere)
  assert.deepEqual(keralaHub.faqs.map(({ question, answer }) => [question, plain(answer)]), ticketFaqs)
  for (const paragraph of ticketParagraphs) assert.ok(texts.includes(paragraph), paragraph)
})

test('prices and sizes follow lib/, and no price is typed in lib/kerala-hub.ts', () => {
  for (const { slug, price, sizes } of keralaHub.tanks) {
    const lowest = Math.min(...prices.productPrices(slug).map((entry) => entry.price))
    assert.ok(price.startsWith(`${rupee(lowest)} (`), slug)
    const { capacities } = products.find((p) => p.slug === slug)
    assert.deepEqual(sizes.match(/\d{1,2},\d{3}|\d{3}/g).map((n) => Number(n.replace(',', ''))), capacities, slug)
  }
  const known = new Set([
    ...prices.premiumPrices.flatMap(({ threeLayerWhite, twoLayerBlack, twoLayerBlue }) => [threeLayerWhite, twoLayerBlack, twoLayerBlue]),
    ...prices.otherTankPrices.map(({ litres1000 }) => litres1000),
    ...prices.easyCleanPrices.map(({ price }) => price),
    ...prices.septicPrices.map(({ price }) => price),
  ].map(rupee))
  const figures = texts.join('\n').match(/₹\d[\d,]*\d/g)
  assert.equal(figures.length, 12)
  for (const figure of figures) assert.ok(known.has(figure), figure)
  assert.doesNotMatch(readFileSync(join('lib', 'kerala-hub.ts'), 'utf8'), /₹\s?\d/)
})

test('flush ranges match the septic models', () => {
  const range = (prefix) => {
    const n = prices.septicPrices.filter(({ model }) => model.startsWith(prefix)).flatMap(({ dailyFlushes }) => dailyFlushes.split('–').map(Number))
    return `${Math.min(...n)} to ${Math.max(...n)} flushes a day`
  }
  assert.ok(keralaHub.septic[0].includes(`D Series, for ${range('D Series')}`))
  assert.ok(keralaHub.septic[0].includes(`UG Series, for ${range('UG Series')}`))
})

test('shop counts equal the dealer lists, and 96 is their sum', () => {
  const counts = [dealers.malappuramDealers, dealers.kozhikodeDealers, dealers.kannurDealers, dealers.kasaragodDealers].map(({ length }) => length)
  assert.deepEqual(keralaHub.where.map(({ shops }) => Number(shops.match(/^\d+/)[0])), counts)
  assert.ok(keralaHub.metaDescription.includes(` ${counts.reduce((a, b) => a + b)} shops `))
})

test('free delivery names Malappuram and Kozhikode only', () => {
  const free = texts.flatMap((t) => t.match(/[^.]+\./g) ?? []).map((s) => s.trim()).filter((s) => /\bfree\b/i.test(s))
  assert.deepEqual(free, [
    'Delivery is free anywhere in Malappuram district.',
    'Delivery is free anywhere in Kozhikode district.',
    'Delivery is free in Malappuram and Kozhikode districts.',
  ])
})

const banned = /\bbest\b|No\. ?1|\bleading\b|guarantee|warrant|leak-?\s?proof|self-?\s?cleaning|anti-?\s?bacterial/i
const bannedMarks = /\bBIS\b|\bISI\b/
const otherDistricts = /Thiruvananthapuram|Trivandrum|Kollam|Pathanamthitta|Alappuzha|Alleppey|Kottayam|Idukki|Ernakulam|Kochi|Cochin|Thrissur|Trichur|Palakkad|Palghat|Wayanad|തിരുവനന്തപുരം|കൊല്ലം|പത്തനംതിട്ട|ആലപ്പുഴ|കോട്ടയം|ഇടുക്കി|എറണാകുളം|കൊച്ചി|തൃശ്ശൂർ|തൃശൂർ|പാലക്കാട്|വയനാട്/i

test('no banned word, no other district; food-grade only in the material answer', () => {
  for (const text of texts) {
    assert.doesNotMatch(text, banned, text)
    assert.doesNotMatch(text, bannedMarks, text)
    assert.doesNotMatch(text, otherDistricts, text)
  }
  assert.deepEqual(texts.filter((t) => /food[- ]grade/i.test(t)), [ticketFaqs[2][1]])
  assert.ok(ticketFaqs[2][1].endsWith(premiumClaims.material.slice(1)))
})

test('Kerala is not a district', () => {
  assert.deepEqual(districts.map(({ slug }) => slug), ['malappuram', 'kozhikode', 'kannur', 'kasaragod'])
})

// Built pages.
const built = (route) => join('.next', 'server', 'app', `${route}.html`)
const skip = !existsSync(built('water-tanks/kerala')) && 'no build'
const decode = (s) => s.replace(/<!-- -->/g, '').replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"')
const read = (route) => readFileSync(built(route), 'utf8')
const mainOf = (html) => html.match(/<main[\s>][\s\S]*<\/main>/)[0]
const visible = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ')

test('built Kerala page: head, h1, headings, links, JSON-LD, no GTM', { skip }, () => {
  const html = read('water-tanks/kerala')
  assert.equal(html.match(/<title>/g).length, 1)
  assert.equal(decode(html.match(/<title>([^<]*)<\/title>/)[1]), keralaHub.metaTitle)
  assert.equal(html.match(/<meta name="description"/g).length, 1)
  assert.ok(decode(html).includes(`<meta name="description" content="${keralaHub.metaDescription}"`))
  assert.match(html, /<link rel="canonical" href="https:\/\/www\.dorisglobal\.com\/water-tanks\/kerala"/)
  assert.doesNotMatch(html, /hreflang/i)
  assert.ok(!html.includes('GTM-'))
  assert.equal(html.match(/<h1[\s>]/g).length, 1)
  assert.deepEqual([...mainOf(html).matchAll(/<h2[^>]*>([^<]*)<\/h2>/g)].map(([, h]) => decode(h)), [
    'DORIS water tanks and their prices', 'Which size do you need?', 'Where to buy DORIS tanks in Kerala',
    'Septic tanks in Kerala', 'Questions people ask', 'Summary in Malayalam',
  ])
  const locs = readFileSync(join('public', 'sitemap.xml'), 'utf8')
  const hrefs = [...new Set([...mainOf(html).matchAll(/href="(\/[^"]*)"/g)].map(([, href]) => href))]
  assert.equal(hrefs.length, 1 + 7 + 1 + 5 + 4 + 1) // home, tanks, price list, guides, districts, septic
  for (const href of hrefs) assert.ok(locs.includes(`<loc>https://www.dorisglobal.com${href}</loc>`), href)
  const nodes = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, j]) => JSON.parse(j)['@graph'])
  assert.deepEqual(nodes.map((n) => n['@type']).sort(), ['BreadcrumbList', 'FAQPage', 'Organization'])
  assert.deepEqual(nodes.find((n) => n['@type'] === 'FAQPage').mainEntity.map((q) => [q.name, q.acceptedAnswer.text]), ticketFaqs)
  assert.doesNotMatch(html, /"Offer"|aggregateRating|LocalBusiness/)
  const text = visible(mainOf(html))
  assert.doesNotMatch(text, banned)
  assert.doesNotMatch(text, bannedMarks)
  assert.doesNotMatch(text, otherDistricts)
  assert.match(html, /<p lang="ml"/)
})

test('built pages: one body link from home and /products, and the footer link', { skip }, () => {
  for (const [route, count] of [['products', 1], ['guides/water-tank-price-list', 0]]) {
    const html = read(route)
    assert.equal(mainOf(html).split('href="/water-tanks/kerala"').length - 1, count, route)
    assert.equal(html.split('href="/water-tanks/kerala"').length - 1, count + 1, route)
  }
  const home = readFileSync(join('app', 'home-page-client.tsx'), 'utf8')
  assert.equal(home.split('href="/water-tanks/kerala"').length - 1, 1)
})

test('price list: the H1 has Kerala; link labels keep the old title', { skip }, () => {
  const html = read('guides/water-tank-price-list')
  assert.match(html, /<h1[^>]*>DORIS water tank and septic tank price list, Kerala<\/h1>/)
  assert.match(read('water-tanks/kannur'), /<span>DORIS water tank and septic tank price list<\/span>/)
})
