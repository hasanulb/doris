import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'

// GEO-069: the installation guide's inlet and outlet pipe is 4 inch (100 mm) (Management, 22 Dec 2026: "100 mm pipe, correct it").
// Compile the guide data first, as in tests/septic-tanks.test.mjs, into GEO069_TEST_BUILD.
const compiled = process.env.GEO069_TEST_BUILD
const load = async (name) => (await import(pathToFileURL(join(compiled, `${name}.js`)).href)).default
const { guides } = await load('guides')

const guide = guides.find(({ slug }) => slug === 'septic-tank-installation-guide')
const data = JSON.stringify(guide)
const svg = readFileSync('public/images/guides/septic-installation/step-5-pipes-section.svg', 'utf8')

test('no 3 inch or 75 mm pipe in the guide data or the Fig. 5 drawing', () => {
  for (const text of [data, svg]) {
    assert.doesNotMatch(text, /3 inch|75 mm|3 in inlet|3 ഇഞ്ച്/)
  }
})

test('the five corrected strings are present', () => {
  assert.ok(data.includes('4 inch (100 mm) PVC pipe and fittings for the inlet and outlet'))
  assert.ok(data.includes('Use 4 inch (100 mm) pipe for the inlet and outlet. Run the inlet from the house'))
  assert.ok(data.includes('Section along the tank in the open pit: the 4 inch inlet run from the house falling to the tank, and the outlet run to the soak pit.'))
  assert.ok(guide.malayalamSummary.includes('ഇൻലെറ്റിനും ഔട്ട്‌ലെറ്റിനും 4 ഇഞ്ച് പൈപ്പ് ഉപയോഗിക്കുക'))
  assert.ok(svg.includes('>4 in inlet: steady fall to tank<'))
})

test('no warranty, guarantee, leak-proof, lifespan or food-grade wording', () => {
  assert.doesNotMatch(data, /warranty|guarantee|leak-?proof|lifespan|life span|food-grade/i)
})
