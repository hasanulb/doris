import assert from 'node:assert/strict'
import { join } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'

// GEO-048. Compile the product data first:
// node node_modules/typescript/bin/tsc lib/products.ts lib/products-ml.ts --module commonjs --target ES2022 --outDir $env:GEO048_TEST_BUILD --skipLibCheck --strict
const compiled = process.env.GEO048_TEST_BUILD
const load = async (name) => (await import(pathToFileURL(join(compiled, `${name}.js`)).href)).default
const { products } = await load('products')
const { mlProducts } = await load('products-ml')

test('there is one Malayalam page per English product', () => {
  assert.deepEqual(mlProducts.map((p) => p.slug).sort(), products.map((p) => p.slug).sort())
})

test('size tables use the numbers from lib/products.ts', () => {
  const numbers = (cells) => new Set(cells.flatMap((cell) => String(cell).match(/[0-9][0-9,]*/g) ?? []).map((n) => Number(n.replace(/,/g, ''))))
  for (const ml of mlProducts) {
    const product = products.find((p) => p.slug === ml.slug)
    const englishRows = product.specs.filter((spec) => spec.type === 'table').flatMap((spec) => spec.table.rows)
    for (const block of ml.blocks.filter((b) => b.type === 'table')) {
      assert.ok(block.rows.length > 0, ml.slug)
      for (const row of block.rows) {
        const mlNumbers = numbers(row)
        // The UG table lists flushes per model in lib/products.ts variants, not in the table rows.
        const match = englishRows.find((english) => {
          const model = String(english[0])
          const variant = (product.variants ?? []).find((v) => model.startsWith('UGS') && v.includes(`(${model})`))
          const pool = numbers([...english, variant ?? ''])
          return [...numbers(english)].every((n) => mlNumbers.has(n)) && [...mlNumbers].every((n) => pool.has(n))
        })
        assert.ok(match, `${ml.slug}: no English row matches ${row.join(' | ')}`)
      }
    }
    const inline = ml.blocks.find((b) => b.type === 'inline')
    if (inline) assert.deepEqual([...numbers([inline.text])], product.capacities, ml.slug)
    const bullets = ml.blocks.find((b) => b.type === 'bullets')
    if (bullets && product.capacities) assert.ok(product.capacities.every((c) => numbers(bullets.items).has(c)), ml.slug)
  }
})

// GEO-053: food-grade, ISO and guarantee claims are confirmed for the Premium 2 and 3 Layer tanks only.
const premiumSlugs = ['overhead-water-tank', 'black-2-layer-tank', 'blue-2-layer-tank']
const claimWords = ['ISO', 'certified', 'സർട്ടിഫൈഡ്', 'ഫുഡ്-ഗ്രേഡ്', 'ഫുഡ് ഗ്രേഡ്', 'ഗ്യാരന്റി']

test('no price or rating claims on any Malayalam page', () => {
  const text = JSON.stringify(mlProducts)
  for (const banned of ['₹', 'Rs.', 'rating', 'റേറ്റിങ്']) assert.ok(!text.includes(banned), banned)
})

test('ISO, certified, food-grade and guarantee claims only on the three Premium tanks', () => {
  for (const ml of mlProducts.filter((p) => !premiumSlugs.includes(p.slug))) {
    const text = JSON.stringify(ml)
    for (const banned of claimWords) assert.ok(!text.includes(banned), `${ml.slug}: ${banned}`)
  }
  for (const product of products.filter((p) => !premiumSlugs.includes(p.slug))) {
    const text = JSON.stringify(product)
    for (const banned of ['ISO 9001', 'food-grade', 'replacement guarantee']) assert.ok(!text.includes(banned), `${product.slug}: ${banned}`)
  }
})

test('the English Premium tanks carry the material and guarantee-card wording', () => {
  for (const slug of premiumSlugs) {
    const product = products.find((p) => p.slug === slug)
    assert.ok(product.merits.includes('Moulded from 100% virgin, food-grade LLDPE, with a UV-stabilised outer layer.'), slug)
    assert.ok(product.merits.includes('10-year replacement guarantee. Terms are on the DORIS guarantee card.'), slug)
    assert.equal(product.warranty, undefined, slug)
  }
})

test('the Easy Clean warranty keeps limited, tank body and the warranty card', () => {
  const easy = mlProducts.find((p) => p.slug === 'easy-clean-tank')
  const warranty = easy.blocks.find((b) => b.type === 'warranty')
  for (const phrase of ['ലിമിറ്റഡ് വാറന്റി', 'ടാങ്ക് ബോഡി', 'വാറന്റി കാർഡിലെ നിബന്ധനകൾക്ക് വിധേയ']) assert.ok(warranty.text.includes(phrase), phrase)
  assert.equal(mlProducts.filter((p) => p.blocks.some((b) => b.type === 'warranty')).length, 1)
  const english = products.find((p) => p.slug === 'easy-clean-tank')
  for (const phrase of ['limited warranty', 'tank body', 'warranty card']) assert.ok(english.warranty.summary.includes(phrase), phrase)
  assert.ok(!JSON.stringify(english).includes('replacement guarantee'))
})

test('no product other than Easy Clean and the Premium tanks mentions a warranty or guarantee', () => {
  for (const slug of products.map((p) => p.slug).filter((s) => s !== 'easy-clean-tank' && !premiumSlugs.includes(s))) {
    const english = JSON.stringify(products.find((p) => p.slug === slug)).toLowerCase()
    const ml = JSON.stringify(mlProducts.find((p) => p.slug === slug))
    for (const word of ['warranty', 'guarantee']) assert.ok(!english.includes(word), `${slug}: ${word}`)
    for (const word of ['വാറന്റി', 'ഗ്യാരന്റി']) assert.ok(!ml.includes(word), `${slug}: ${word}`)
  }
})

test('the Malayalam Premium tanks carry the approved material, guarantee and ISO wording (gate C5)', async () => {
  const { mlPremiumClaims } = await import(pathToFileURL(join(compiled, 'products-ml.js')).href).then((m) => m.default)
  assert.equal(mlPremiumClaims.guarantee, '10 വർഷത്തെ റീപ്ലേസ്‌മെന്റ് ഗ്യാരന്റി. നിബന്ധനകൾ DORIS ഗ്യാരന്റി കാർഡിൽ.')
  for (const slug of premiumSlugs) {
    const ml = mlProducts.find((p) => p.slug === slug)
    assert.ok(ml.features.includes(mlPremiumClaims.material), slug)
    assert.ok(ml.features.includes(mlPremiumClaims.guarantee), slug)
    assert.ok(ml.summary.includes(mlPremiumClaims.material), slug)
    assert.ok(!ml.blocks.some((b) => b.type === 'warranty'), slug)
  }
})
