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

test('no price, ISO, food-grade tank or rating claims', () => {
  const text = JSON.stringify(mlProducts)
  for (const banned of ['ISO', '₹', 'Rs.', 'rating', 'certified', 'ഫുഡ് ഗ്രേഡ് ടാങ്ക്']) assert.ok(!text.includes(banned), banned)
})

test('the Easy Clean warranty keeps limited, tank body and the warranty card', () => {
  const easy = mlProducts.find((p) => p.slug === 'easy-clean-tank')
  const warranty = easy.blocks.find((b) => b.type === 'warranty')
  for (const phrase of ['ലിമിറ്റഡ് വാറന്റി', 'ടാങ്ക് ബോഡി', 'വാറന്റി കാർഡിലെ നിബന്ധനകൾക്ക് വിധേയ']) assert.ok(warranty.text.includes(phrase), phrase)
  assert.equal(mlProducts.filter((p) => p.blocks.some((b) => b.type === 'warranty')).length, 1)
})
