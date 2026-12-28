import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'

// GEO-051 · 0.7. Compile the link, guide and product data first:
// node node_modules/typescript/bin/tsc lib/guide-links.ts lib/guides.ts lib/products.ts --module commonjs --target ES2022 --outDir $env:GEO051L_TEST_BUILD --skipLibCheck --strict
// After `npm run build`, the checks also run on the built pages.
const compiled = process.env.GEO051L_TEST_BUILD
const load = async (name) => (await import(pathToFileURL(join(compiled, `${name}.js`)).href)).default
const { footerGuides, productGuideSlugs } = await load('guide-links')
const { guides } = await load('guides')
const { products } = await load('products')

const guideSlugs = new Set(guides.map(({ slug }) => slug))
const newGuides = [
  { href: '/guides/which-water-tank-to-buy', label: 'Which water tank should I buy?' },
  { href: '/guides/self-cleaning-water-tank', label: 'Is there a self-cleaning water tank?' },
  { href: '/guides/plastic-vs-concrete-septic-tank', label: 'Plastic or concrete septic tank?' },
]
const existingGuides = [
  { href: '/guides/how-to-clean-water-tank', label: 'How to clean a water tank' },
  { href: '/guides/1000-litre-water-tank-size-guide', label: '1,000 L tank size guide' },
  { href: '/guides/septic-tank-size-guide', label: 'Septic tank size guide' },
  // GEO-068: the design guide, next to the size guide.
  { href: '/guides/septic-tank-design', label: 'Septic tank design' },
  { href: '/guides/what-is-lldpe-water-tank', label: 'What is LLDPE?' },
  { href: '/guides/5000-litre-water-tank', label: '5,000 L tank guide' },
  { href: '/guides/septic-tank-installation-guide', label: 'How to install a septic tank' },
  { href: '/guides/water-tank-price-list', label: 'Water tank price list' },
]
// GEO-060: the two size guides, after the GEO-051 guides.
const sizeGuides = [
  { href: '/guides/500-litre-water-tank', label: '500 L tank guide' },
  { href: '/guides/2000-litre-water-tank', label: '2,000 L tank guide' },
]
// GEO-061: the plastic or steel guide, after the size guides.
const steelGuide = [{ href: '/guides/plastic-vs-steel-water-tank', label: 'Plastic or steel water tank?' }]
const districtLinks = [
  // GEO-072: the state page, before the districts.
  { href: '/water-tanks/kerala', label: 'Water tanks in Kerala' },
  { href: '/water-tanks/malappuram', label: 'Water tanks in Malappuram' },
  { href: '/water-tanks/kozhikode', label: 'Water tanks in Kozhikode' },
  { href: '/water-tanks/kannur', label: 'Water tanks in Kannur' },
  { href: '/water-tanks/kasaragod', label: 'Water tanks in Kasaragod' },
]

const waterTankList = ['which-water-tank-to-buy', 'how-to-clean-water-tank', '1000-litre-water-tank-size-guide']
const expectedProductGuides = {
  'overhead-water-tank': waterTankList,
  'black-2-layer-tank': waterTankList,
  'blue-2-layer-tank': waterTankList,
  'cool-tank': waterTankList,
  'easy-clean-tank': ['self-cleaning-water-tank', ...waterTankList],
  'four-layer-foam-tank': waterTankList,
  'capsule-tank': waterTankList,
  // GEO-068: the design guide after the size guide.
  'septic-tank': ['septic-tank-size-guide', 'septic-tank-design', 'plastic-vs-concrete-septic-tank'],
  'septic-tank-ug-series': ['septic-tank-size-guide', 'septic-tank-design', 'plastic-vs-concrete-septic-tank'],
}

test('footer: existing guides, the three GEO-051 guides, the two size guides, the steel guide, then the districts, in order', () => {
  assert.deepEqual(footerGuides.map(({ href, label }) => ({ href, label })), [...existingGuides, ...newGuides, ...sizeGuides, ...steelGuide, ...districtLinks])
})

test('footer: every guide link resolves to a guide', () => {
  for (const { href } of footerGuides.filter(({ href }) => href.startsWith('/guides/'))) {
    assert.ok(guideSlugs.has(href.slice('/guides/'.length)), href)
  }
})

test('footer: no label names "self-cleaning" as a product (register B4)', () => {
  for (const { label } of footerGuides) {
    assert.doesNotMatch(label, /^self[\s-]?cleaning/i, label)
    assert.notEqual(label.toLowerCase(), 'self-cleaning water tanks')
  }
})

test('product pages: guide lists match the ticket table', () => {
  assert.deepEqual(products.map(({ slug }) => slug).sort(), Object.keys(expectedProductGuides).sort())
  for (const product of products) {
    assert.deepEqual(productGuideSlugs(product), expectedProductGuides[product.slug], product.slug)
  }
})

test('product pages: self-cleaning guide on Easy Clean only, listed first', () => {
  for (const product of products) {
    const list = productGuideSlugs(product)
    if (product.slug === 'easy-clean-tank') assert.equal(list[0], 'self-cleaning-water-tank')
    else assert.ok(!list.includes('self-cleaning-water-tank'), product.slug)
  }
})

test('product pages: every listed guide exists', () => {
  for (const product of products) {
    for (const slug of productGuideSlugs(product)) assert.ok(guideSlugs.has(slug), `${product.slug}: ${slug}`)
  }
})

const built = (path) => join('.next', 'server', 'app', `${path}.html`)
const builtAvailable = existsSync(built('products/easy-clean-tank'))

test('built pages: footer and product guide lists', { skip: !builtAvailable && 'no build' }, () => {
  const titleOf = (slug) => guides.find((guide) => guide.slug === slug).title
  for (const page of ['index', 'guides/which-water-tank-to-buy', 'products/cool-tank', 'water-tanks/kannur', 'ml/products/easy-clean-tank']) {
    const html = readFileSync(built(page), 'utf8')
    for (const { href, label } of newGuides) assert.ok(html.includes(`href="${href}"`) && html.includes(label), `${page}: ${href}`)
  }
  for (const [slug, list] of Object.entries(expectedProductGuides)) {
    const html = readFileSync(built(`products/${slug}`), 'utf8')
    const titles = list.map(titleOf)
    const positions = titles.map((title) => html.indexOf(title.replace(/&/g, '&amp;')))
    for (const [i, position] of positions.entries()) assert.ok(position >= 0, `${slug}: ${titles[i]}`)
    assert.deepEqual([...positions].sort((a, b) => a - b), positions, `${slug}: order`)
  }
})
