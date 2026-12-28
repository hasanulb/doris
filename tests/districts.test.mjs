import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'

// GEO-051. Compile the district data first:
// node node_modules/typescript/bin/tsc lib/districts.ts --module commonjs --target ES2022 --outDir $env:GEO051_TEST_BUILD --skipLibCheck --strict
const compiled = process.env.GEO051_TEST_BUILD
const load = async (name) => (await import(pathToFileURL(join(compiled, `${name}.js`)).href)).default
const { districts } = await load('districts')

const district = (slug) => districts.find((d) => d.slug === slug)
const kannur = district('kannur')
const kasaragod = district('kasaragod')
const newPages = [kannur, kasaragod]

/** Every customer-facing text on a district page that comes from the data. */
function pageText(d) {
  return [
    d.metaTitle,
    d.metaDescription,
    d.title,
    d.intro,
    d.malayalamSummary,
    ...d.deliveryTowns,
    ...d.installTowns,
    ...Object.values(d.dealerLed ?? {}).filter((value) => typeof value === 'string'),
    ...d.faqs.flatMap(({ question, answer }) => [question, answer]),
    ...d.dealers.flatMap(({ name, town, phoneDisplay }) => [name, town, phoneDisplay ?? '']),
  ]
}

const townCount = (d, town) => d.dealers.filter((dealer) => dealer.town === town).length
const phoneCount = (d) => d.dealers.filter((dealer) => dealer.phoneE164).length

test('Kannur lists 5 dealers, 3 with a phone; Kasaragod lists 17, 12 with a phone', () => {
  assert.equal(kannur.dealers.length, 5)
  assert.equal(phoneCount(kannur), 3)
  assert.equal(kasaragod.dealers.length, 17)
  assert.equal(phoneCount(kasaragod), 12)
})

test('the shop counts in title, description and intro follow the dealer array', () => {
  assert.equal(kannur.metaTitle, 'Water Tanks in Kannur: 5 Shops Selling DORIS | DORIS')
  assert.match(kannur.metaDescription, /^Five shops in Kannur district/)
  assert.match(kannur.intro, /^Five shops in Kannur district/)
  assert.equal(kasaragod.metaTitle, 'Water Tanks in Kasaragod: 17 Shops Selling DORIS | DORIS')
  assert.match(kasaragod.metaDescription, /^17 shops across Kasaragod district/)
  assert.match(kasaragod.intro, /^17 shops across Kasaragod district/)
  assert.match(kasaragod.malayalamSummary, /ജില്ലയിലെ 17 കടകളിൽ/)
})

test('the fixed town wording still matches the dealer lists', () => {
  // Kannur: "three in Payyanur, one in Karivellur and one in Koodali", and "അഞ്ച്" (five) in Malayalam.
  assert.equal(townCount(kannur, 'Payyanur'), 3)
  assert.equal(townCount(kannur, 'Karivellur'), 1)
  assert.equal(townCount(kannur, 'Koodali'), 1)
  assert.equal(kannur.dealers.length, 5, 'the Malayalam summary says five shops')
  // Kasaragod: "Three shops in Kanhangad" and the town list FAQ.
  assert.equal(townCount(kasaragod, 'Kanhangad'), 3)
  const towns = [...new Set(kasaragod.dealers.map(({ town }) => town))]
  const faq = kasaragod.faqs.find(({ question }) => question.startsWith('Which towns')).answer
  assert.equal(faq, `${towns.slice(0, -1).join(', ')} and ${towns.at(-1)}.`)
})

test('dealers are sorted by town, then name', () => {
  for (const d of newPages) {
    const sorted = [...d.dealers].sort((a, b) => a.town.localeCompare(b.town) || a.name.localeCompare(b.name))
    assert.deepEqual(d.dealers.map(({ name }) => name), sorted.map(({ name }) => name), d.slug)
  }
})

test('tel: numbers are E.164, including the two Payyanur landlines', () => {
  for (const d of newPages) {
    for (const dealer of d.dealers.filter(({ phoneE164 }) => phoneE164)) {
      assert.match(dealer.phoneE164, /^\+91[0-9]{10}$/, dealer.name)
      assert.ok(dealer.phoneDisplay, dealer.name)
      assert.equal(dealer.phoneDisplay.replace(/\D/g, '').slice(-10), dealer.phoneE164.slice(-10), dealer.name)
    }
  }
  assert.equal(kannur.dealers.find(({ name }) => name === 'New Royal Electricals').phoneE164, '+914985201852')
  assert.equal(kannur.dealers.find(({ name }) => name === 'Rainbow Electricals').phoneE164, '+914985204242')
})

test('"install" appears only in the fixed lines that say DORIS does not install there', () => {
  const allowed = [
    /^DORIS's own installation team works in Manjeri, Malappuram, Nilambur and Kondotty\.$/,
    /^It does not install in (Kannur|Kasaragod) district\.$/,
    /^Does DORIS install tanks in (Kannur|Kasaragod)\?$/,
    // The FAQ answer "No. DORIS installs tanks in ... only." splits after "No.".
    /^DORIS installs tanks in Manjeri, Malappuram, Nilambur and Kondotty only\.$/,
  ]
  for (const d of newPages) {
    const sentences = pageText(d).flatMap((text) => text.match(/[^.?!]+[.?!]?/g) ?? []).map((s) => s.trim())
    for (const sentence of sentences.filter((s) => /install/i.test(s))) {
      assert.ok(allowed.some((pattern) => pattern.test(sentence)), `${d.slug}: ${sentence}`)
    }
    assert.deepEqual(d.installTowns, [], d.slug)
  }
})

// GEO-067 (Management, 21 Dec 2026): in Kannur and Kasaragod, DORIS delivers septic tanks only, direct and free within a
// week. That wording is allowed in exactly one FAQ answer per district; water-tank text still has no delivery wording.
const septicDeliveryAnswer = (name) =>
  `In ${name} district, DORIS tanks are supplied through the shops listed on this page. Call the shop to check it has the septic tank you need. DORIS also delivers septic tanks to ${name} district directly from its factory in Manjeri, free of charge, within a week of the order. Call DORIS on 095628 45000.`

test('no delivery wording (apart from the GEO-067 septic answer), no delivery towns and no photos on either page', () => {
  for (const d of newPages) {
    for (const text of pageText(d).filter((t) => t !== septicDeliveryAnswer(d.name))) assert.doesNotMatch(text, /deliver|free/i, `${d.slug}: ${text}`)
    assert.equal(d.faqs.filter(({ answer }) => answer === septicDeliveryAnswer(d.name)).length, 1, d.slug)
    assert.deepEqual(d.deliveryTowns, [], d.slug)
    assert.equal(d.dealerLed.deliveryText, undefined, d.slug)
    assert.equal(d.dealerLed.dealerPhotos, undefined, d.slug)
    assert.deepEqual([...d.installationPhotos, ...d.factoryPhotos], [], d.slug)
    assert.equal(d.septicPhoto, undefined, d.slug)
  }
})

test('"Kannur Hardwares" is a Kasaragod shop only', () => {
  assert.ok(kasaragod.dealers.some(({ name, town }) => name === 'Kannur Hardwares' && town === 'Seethangoli'))
  assert.ok(!kannur.dealers.some(({ name }) => name === 'Kannur Hardwares'))
  assert.ok(!pageText(kannur).some((text) => text.includes('Kannur Hardwares')))
})

test('Payaswini Traders stays out until Sales confirms it (gate G5)', () => {
  for (const d of districts) assert.ok(!d.dealers.some(({ name }) => /Payaswini/i.test(name)), d.slug)
})

test('the Malappuram and Kozhikode pages keep their dealer counts and delivery text', () => {
  assert.equal(district('malappuram').dealers.length, 34)
  assert.equal(district('kozhikode').dealers.length, 40)
  assert.match(district('kozhikode').dealerLed.deliveryText, /^DORIS delivers directly from the factory/)
  assert.equal(district('kozhikode').dealerLed.dealerPhotos.length, 3)
  assert.deepEqual(districts.map(({ slug }) => slug), ['malappuram', 'kozhikode', 'kannur', 'kasaragod'])
})

// GEO-072: one added line on each built district page, linking to the Kerala page.
const builtDistrict = (slug) => join('.next', 'server', 'app', 'water-tanks', `${slug}.html`)
test('built district pages: one line links to /water-tanks/kerala', { skip: !existsSync(builtDistrict('kannur')) && 'no build' }, () => {
  for (const { slug } of districts) {
    const main = readFileSync(builtDistrict(slug), 'utf8').match(/<main>[\s\S]*?<\/main>/)[0]
    assert.equal(main.split('href="/water-tanks/kerala"').length, 2, slug)
    const text = main.replace(/<!-- -->/g, '').replace(/<[^>]+>/g, '')
    assert.equal(text.split('See all DORIS districts: Water tanks in Kerala').length, 2, slug)
  }
})
