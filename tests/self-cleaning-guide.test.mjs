import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'

// GEO-051 · 0.6. Compile the guide and product data first:
// node node_modules/typescript/bin/tsc lib/guides.ts lib/products.ts --module commonjs --target ES2022 --outDir $env:GEO051C_TEST_BUILD --skipLibCheck --strict
// After `npm run build`, the checks also run on the built page's text and JSON-LD.
const compiled = process.env.GEO051C_TEST_BUILD
const load = async (name) => (await import(pathToFileURL(join(compiled, `${name}.js`)).href)).default
const { guides } = await load('guides')
const prices = await load('price-list')
const { products } = await load('products')
const { districts } = await load('districts')

const guide = guides.find(({ slug }) => slug === 'self-cleaning-water-tank')
const blocks = guide.sections.flatMap(({ blocks }) => blocks)
/** Link markup removed: '[Easy Clean](/products/x)' → 'Easy Clean'. */
const plain = (text) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
const dataText = [
  guide.metaTitle, guide.metaDescription, guide.title, guide.shortAnswer,
  ...guide.sections.flatMap(({ heading, blocks }) => [heading, ...blocks.flatMap((block) => {
    if (block.type === 'p') return [block.text]
    if (block.type === 'ul') return block.items
    if (block.type === 'ol') return block.items.map(({ text }) => text)
    if (block.type === 'table') return [block.caption, ...block.columns, ...block.rows.flat()]
    if (block.type === 'img') return block.images.flatMap(({ alt, caption }) => [alt, caption])
    return []
  })]),
  ...guide.faqs.flatMap(({ question, answer }) => [question, answer]), guide.malayalamSummary, ...guide.sources,
].map(plain).join('\n')

// The built page: visible text of <main> plus the JSON-LD, when a build exists.
const builtFile = join('.next', 'server', 'app', 'guides', 'self-cleaning-water-tank.html')
const built = existsSync(builtFile) ? readFileSync(builtFile, 'utf8') : null
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>')
const builtText = built
  ? [
    decode(built.match(/<main[^>]*>([\s\S]*)<\/main>/)[1].replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<\/(p|h\d|li|div|td|th|figcaption|dt|dd)>/g, '\n').replace(/<[^>]+>/g, ' ')).replace(/[^\S\n]+/g, ' '),
    ...[...built.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]),
  ].join('\n')
  : null
const texts = builtText ? { data: dataText, built: builtText } : { data: dataText }
const rupee = (n) => `₹${String(n).replace(/\B(?=(\d{3})+$)/, ',')}`

test('the guide exists with the approved title and five FAQs', () => {
  assert.ok(guide)
  assert.equal(guide.title, 'Self-cleaning water tanks: what they are and how they work')
  assert.equal(guide.faqs.length, 5)
})

test('the page says no tank cleans itself in the short answer, section 1 and the first FAQ', () => {
  const says = (text) => /no (water )?tank cleans itself/i.test(text)
  assert.ok(says(guide.shortAnswer))
  assert.ok(guide.sections[0].blocks.some((block) => block.type === 'p' && says(block.text)))
  assert.ok(says(guide.faqs[0].answer))
})

test('every ₹ figure, including the Malayalam summary, is an Easy Clean price in lib/price-list.ts', () => {
  const known = new Set(prices.easyCleanPrices.map(({ price }) => rupee(price)))
  for (const [where, text] of Object.entries(texts)) {
    const found = text.match(/₹\d{1,3}(?:,\d{3})*/g)
    assert.ok(found.length >= 5, where)
    for (const figure of found) assert.ok(known.has(figure), `${where}: ${figure}`)
  }
  assert.deepEqual(guide.malayalamSummary.match(/₹[\d,]+/g), ['₹18,700', '₹23,000'])
  const table = blocks.find(({ type }) => type === 'table')
  assert.deepEqual(table.rows, [['2.5 ft', '₹18,700'], ['4 ft', '₹20,650'], ['6 ft', '₹23,000']])
})

test('no claims words', () => {
  for (const [where, text] of Object.entries(texts)) {
    assert.doesNotMatch(text, /cleans itself automatically|never clean|no cleaning|maintenance-free|anti-bacterial|nano|germ|algae-free|guarantee|first in|world['’]s first|india['’]s first|food-grade|\bbest\b/i, where)
    assert.doesNotMatch(text, /\bISO\b/, where)
  }
})

test('Auto Clean and Self Cleaning are never DORIS product names', () => {
  for (const [where, text] of Object.entries(texts)) {
    // Within one block of text: the template's "Guide · DORIS" label sits above the heading in its own element.
    assert.doesNotMatch(text, /DORIS[^\S\n]+(Auto[\s-]?Clean|Self[\s-]?Cleaning)/i, where)
  }
  assert.match(dataText, /DORIS Self Clean/)
})

test('the page names no other company or brand', () => {
  // Every capitalised English word must be one of these; a brand name would show up here.
  const allowed = new Set([
    'DORIS', 'Easy', 'Clean', 'Self', 'Self-Cleaning', 'Self-cleaning', 'Easy-Clean', 'Auto-Clean', 'Kerala', 'Manjeri', 'GST', 'L', 'Water', 'Tank', 'Tanks', 'Layer', '5-Layer',
    'What', 'How', 'Is', 'Does', 'The', 'There', 'No', 'Yes', 'You', 'These', 'Check', 'Heavier', 'Sediment', 'Open', 'On', 'Look', 'Keep', 'A', 'It', 'Its', 'Two', 'To', 'From', 'Twice', 'For', 'Illustration', 'Schematic', 'Prices', 'Price', 'Stand', 'They', 'Work', 'With', 'And', 'Auto', 'Tanks', 'Summary', 'Malayalam', 'Sources', 'Frequently', 'Questions', 'Last', 'Short', 'Home', 'Guides', 'Call', 'WhatsApp', 'I', 'See', 'December',
    ...districts.map(({ name }) => name),
  ])
  const capitalised = new Set(plain(dataText).match(/\b[A-Z][\w-]*/g))
  const unexpected = [...capitalised].filter((word) => !allowed.has(word))
  assert.deepEqual(unexpected, [])
})

test('warranty appears only in the section 5 sentence and the Sources line', () => {
  const sentence = 'The tank body has a 10-year limited warranty against manufacturing defects, subject to the warranty card terms, and the warranty depends on following the recommended maintenance.'
  const rest = dataText.replace(sentence, '').replace('DORIS Easy Clean product page and warranty terms', '')
  assert.ok(dataText.includes(sentence))
  assert.doesNotMatch(rest, /warrant/i)
})

test('no free or delivery wording', () => {
  for (const [where, text] of Object.entries(texts)) {
    const visible = where === 'built' ? text.replace(/https?:\/\/\S+/g, '') : text
    assert.doesNotMatch(visible, /\bfree\b|deliver/i, where)
  }
})

test('the guide lists every district page', () => {
  const list = blocks.filter(({ type }) => type === 'ul').at(-1)
  assert.deepEqual(list.items, districts.map(({ name, slug }) => `[Water tanks in ${name}](/water-tanks/${slug})`))
})

test('the schematic matches the Easy Clean product page', () => {
  const illustration = products.find(({ slug }) => slug === 'easy-clean-tank').feature.illustration
  const image = blocks.find(({ type }) => type === 'img').images[0]
  for (const key of ['src', 'alt', 'caption', 'width', 'height']) assert.equal(image[key], illustration[key], key)
})

test('the cleaning guide points here, and the Easy Clean page has the flushing FAQ', () => {
  const cleaning = guides.find(({ slug }) => slug === 'how-to-clean-water-tank')
  const section = cleaning.sections.find(({ heading }) => heading === 'Is there a self-cleaning water tank?')
  assert.deepEqual(section.blocks, [{
    type: 'p',
    text: 'No tank cleans itself. “Self-cleaning” usually means a tank with a drain at its lowest point, so settled sediment can be flushed out. See [self-cleaning water tanks: what they are and how they work](/guides/self-cleaning-water-tank).',
  }])
  assert.ok(JSON.stringify(cleaning).includes('If your tank has a bottom drain, open it briefly during your regular checks.'))
  const faqs = products.find(({ slug }) => slug === 'easy-clean-tank').faqs
  const index = faqs.findIndex(({ question }) => question === 'How does the Easy Clean bottom drain work?')
  assert.deepEqual(faqs[index + 1], { question: 'How often should I flush the Easy Clean tank?', answer: 'Twice a month, through the bottom drain.' })
})
