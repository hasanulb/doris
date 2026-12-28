import assert from 'node:assert/strict'
import { join } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'

// Compile lib/analytics.ts first, as described in docs/GEO-016-release.md:
// node node_modules/typescript/bin/tsc lib/analytics.ts --module commonjs --target ES2022 --outDir $env:GEO037_TEST_BUILD --skipLibCheck --strict
const compiled = process.env.GEO037_TEST_BUILD
const { contactMethods, contactPlacements, enquiryDistricts, getContactEventPayload, getLandingAttribution } =
  (await import(pathToFileURL(join(compiled, 'analytics.js')).href)).default

const slugs = ['easy-clean-tank', 'cool-tank']
const guideSlugs = ['how-to-clean-water-tank', 'septic-tank-size-guide']
const event = (method, placement, district) => ({ method, placement, district })

test('builds fixed payloads for each page type', () => {
  assert.deepEqual(getContactEventPayload(event('phone', 'header'), '/', slugs), {
    event: 'doris_contact_click',
    doris_contact_method: 'phone',
    doris_contact_placement: 'header',
    doris_page_type: 'home',
    doris_product: '(none)',
    doris_enquiry_district: '(not set)',
  })
  assert.equal(getContactEventPayload(event('phone', 'products_cta'), '/products', slugs).doris_page_type, 'products')

  const product = getContactEventPayload(event('enquiry_link', 'product_hero'), '/products/easy-clean-tank', slugs)
  assert.equal(product.doris_page_type, 'product')
  assert.equal(product.doris_product, 'easy-clean-tank')
})

test('the form event carries only the allow-listed district', () => {
  const payload = getContactEventPayload(event('whatsapp_form', 'contact_form', 'kozhikode'), '/', slugs)
  assert.equal(payload.doris_enquiry_district, 'kozhikode')
  assert.equal(getContactEventPayload(event('whatsapp_form', 'contact_form', 'Manjeri'), '/', slugs), null)
  assert.equal(getContactEventPayload(event('whatsapp_form', 'contact_form'), '/', slugs), null)
})

test('unknown methods, placements and districts drop the whole event', () => {
  assert.equal(getContactEventPayload(event('tel:+919876543210', 'header'), '/', slugs), null)
  assert.equal(getContactEventPayload(event('phone', 'sidebar'), '/', slugs), null)
  assert.equal(getContactEventPayload(event(undefined, undefined), '/', slugs), null)
  assert.equal(getContactEventPayload(event({ toString: () => 'phone' }, 'header'), '/', slugs), null)
})

test('district is ignored for methods other than the form', () => {
  const payload = getContactEventPayload(event('phone', 'footer', 'kannur'), '/', slugs)
  assert.equal(payload.doris_enquiry_district, '(not set)')
  assert.equal(getContactEventPayload(event('email', 'footer', 'Test Town'), '/', slugs).doris_enquiry_district, '(not set)')
})

test('guide pages give page type guide and no product', () => {
  assert.deepEqual(getContactEventPayload(event('phone', 'guide_cta'), '/guides/septic-tank-size-guide', slugs, guideSlugs), {
    event: 'doris_contact_click',
    doris_contact_method: 'phone',
    doris_contact_placement: 'guide_cta',
    doris_page_type: 'guide',
    doris_product: '(none)',
    doris_enquiry_district: '(not set)',
  })
  assert.equal(getContactEventPayload(event('whatsapp_chat', 'floating'), '/guides/how-to-clean-water-tank', slugs, guideSlugs).doris_page_type, 'guide')
  assert.equal(getContactEventPayload(event('phone', 'footer'), '/guides/unknown-guide', slugs, guideSlugs), null)
  assert.equal(getContactEventPayload(event('phone', 'footer'), '/guides/', slugs, guideSlugs), null)
  assert.equal(getContactEventPayload(event('phone', 'footer'), '/guides', slugs, guideSlugs), null)
  assert.equal(getContactEventPayload(event('phone', 'footer'), '/guides/easy-clean-tank', slugs, guideSlugs), null)
  assert.equal(getContactEventPayload(event('phone', 'footer'), '/guides/septic-tank-size-guide', slugs), null)
})

test('district pages give page type district and no product (GEO-044)', () => {
  const districtSlugs = ['malappuram']
  const at = (detail, path) => getContactEventPayload(detail, path, slugs, guideSlugs, districtSlugs)
  assert.deepEqual(at(event('dealer_phone', 'district_dealer'), '/water-tanks/malappuram'), {
    event: 'doris_contact_click',
    doris_contact_method: 'dealer_phone',
    doris_contact_placement: 'district_dealer',
    doris_page_type: 'district',
    doris_product: '(none)',
    doris_enquiry_district: '(not set)',
  })
  assert.equal(at(event('dealer_directions', 'district_dealer'), '/water-tanks/malappuram').doris_contact_method, 'dealer_directions')
  const form = at(event('whatsapp_form', 'district_cta', 'malappuram'), '/water-tanks/malappuram')
  assert.equal(form.doris_contact_placement, 'district_cta')
  assert.equal(form.doris_enquiry_district, 'malappuram')
  assert.equal(at(event('phone', 'district_cta'), '/water-tanks/kozhikode'), null)
  assert.equal(at(event('phone', 'district_cta'), '/water-tanks/'), null)
  assert.equal(at(event('phone', 'district_cta'), '/water-tanks'), null)
  assert.equal(getContactEventPayload(event('phone', 'district_cta'), '/water-tanks/malappuram', slugs, guideSlugs), null)
  assert.equal(at(event('dealer_phone', 'district_dealer', 'Shop name'), '/water-tanks/malappuram').doris_enquiry_district, '(not set)')
})

test('the 5,000 L guide reports page type guide with fixed values (GEO-049)', () => {
  const allGuides = [...guideSlugs, '5000-litre-water-tank']
  assert.deepEqual(getContactEventPayload(event('phone', 'guide_cta'), '/guides/5000-litre-water-tank', slugs, allGuides), {
    event: 'doris_contact_click',
    doris_contact_method: 'phone',
    doris_contact_placement: 'guide_cta',
    doris_page_type: 'guide',
    doris_product: '(none)',
    doris_enquiry_district: '(not set)',
  })
  assert.equal(getContactEventPayload(event('phone', 'guide_cta'), '/guides/5000-litre-water-tank', slugs, guideSlugs), null)
  assert.equal(getContactEventPayload(event('phone', 'footer'), '/guides/5000-litre-water-tank?price=39500', slugs, allGuides), null)
})

test('the Kozhikode district page reuses the same fixed values (GEO-044)', () => {
  const districtSlugs = ['malappuram', 'kozhikode']
  const at = (detail, path) => getContactEventPayload(detail, path, slugs, guideSlugs, districtSlugs)
  assert.deepEqual(at(event('dealer_phone', 'district_dealer'), '/water-tanks/kozhikode'), {
    event: 'doris_contact_click',
    doris_contact_method: 'dealer_phone',
    doris_contact_placement: 'district_dealer',
    doris_page_type: 'district',
    doris_product: '(none)',
    doris_enquiry_district: '(not set)',
  })
  const form = at(event('whatsapp_form', 'district_cta', 'kozhikode'), '/water-tanks/kozhikode')
  assert.equal(form.doris_enquiry_district, 'kozhikode')
  assert.equal(form.doris_page_type, 'district')
  assert.equal(at(event('dealer_phone', 'district_dealer', '+919744140275'), '/water-tanks/kozhikode').doris_enquiry_district, '(not set)')
  assert.equal(at(event('phone', 'district_cta'), '/water-tanks/kannur'), null)
  assert.equal(at(event('phone', 'district_cta'), '/water-tanks/kasaragod'), null)
})

test('Malayalam product pages report page type product (GEO-048)', () => {
  const ml = getContactEventPayload(event('phone', 'product_hero'), '/ml/products/easy-clean-tank', slugs)
  assert.equal(ml.doris_page_type, 'product')
  assert.equal(ml.doris_product, 'easy-clean-tank')
  assert.equal(getContactEventPayload(event('whatsapp_chat', 'product_hero'), '/ml/products/cool-tank', slugs).doris_product, 'cool-tank')
  assert.equal(getContactEventPayload(event('phone', 'product_hero'), '/ml/products/unknown-tank', slugs), null)
  assert.equal(getContactEventPayload(event('phone', 'product_hero'), '/ml/products/', slugs), null)
  assert.equal(getContactEventPayload(event('phone', 'product_hero'), '/ml/products', slugs), null)
  assert.equal(getContactEventPayload(event('phone', 'product_hero'), '/ml', slugs), null)
  assert.equal(getContactEventPayload(event('phone', 'product_hero'), '/ml/ml/products/cool-tank', slugs), null)
})

test('the septic tanks page reports page type products and no product (GEO-067)', () => {
  const payload = getContactEventPayload(event('whatsapp_chat', 'products_cta'), '/septic-tanks', slugs)
  assert.equal(payload.doris_page_type, 'products')
  assert.equal(payload.doris_product, '(none)')
  assert.equal(getContactEventPayload(event('phone', 'products_cta'), '/septic-tanks/', slugs), null)
  assert.equal(getContactEventPayload(event('phone', 'products_cta'), '/septic-tanks/d-series', slugs), null)
})

test('the Kerala page reports page type products and no district (GEO-072)', () => {
  const payload = getContactEventPayload(event('phone', 'products_cta', 'malappuram'), '/water-tanks/kerala', slugs)
  assert.equal(payload.doris_page_type, 'products')
  assert.equal(payload.doris_product, '(none)')
  assert.equal(payload.doris_enquiry_district, '(not set)')
  assert.ok(!enquiryDistricts.includes('kerala'))
  assert.equal(getContactEventPayload(event('phone', 'products_cta'), '/water-tanks/kerala/', slugs), null)
})

test('unknown pages and product slugs return null', () => {
  assert.equal(getContactEventPayload(event('phone', 'footer'), '/products/unknown-tank', slugs), null)
  assert.equal(getContactEventPayload(event('phone', 'footer'), '/products/', slugs), null)
  assert.equal(getContactEventPayload(event('phone', 'footer'), '/terms', slugs), null)
  assert.equal(getContactEventPayload(event('email', 'footer'), '/privacy', slugs), null)
})

test('payload values never contain contact details or URLs', () => {
  for (const method of contactMethods) {
    for (const placement of contactPlacements) {
      for (const district of enquiryDistricts) {
        const payload = getContactEventPayload(event(method, placement, district), '/products/cool-tank', slugs)
        const serialised = JSON.stringify(payload)
        for (const forbidden of ['wa.me', 'tel:', 'mailto:', '?', 'http']) {
          assert.ok(!serialised.includes(forbidden), `${serialised} contains ${forbidden}`)
        }
      }
    }
  }
})

test('campaign names accept gbp and still reject unlisted campaigns', () => {
  const gbp = getLandingAttribution('?utm_source=google&utm_medium=organic&utm_campaign=gbp', '')
  assert.equal(gbp.doris_campaign_name, 'gbp')
  assert.equal(gbp.doris_campaign_source, 'google')
  assert.equal(gbp.doris_campaign_medium, 'organic')
  const other = getLandingAttribution('?utm_source=google&utm_medium=organic&utm_campaign=winter-sale', '')
  assert.equal(other.doris_campaign_name, '(not set)')
})

test('directory listings are recognised as sources (GEO-045)', () => {
  for (const source of ['justdial', 'indiamart', 'apple_maps']) {
    const tagged = getLandingAttribution(`?utm_source=${source}&utm_medium=referral&utm_campaign=geo-2027`, '')
    assert.deepEqual(tagged, {
      doris_page_referrer: '',
      doris_campaign_source: source,
      doris_campaign_medium: 'referral',
      doris_campaign_name: 'geo-2027',
    })
  }
  const hosts = {
    'justdial.com': 'justdial',
    'www.justdial.com': 'justdial',
    'indiamart.com': 'indiamart',
    'www.indiamart.com': 'indiamart',
    'm.indiamart.com': 'indiamart',
    'dir.indiamart.com': 'indiamart',
    'maps.apple.com': 'apple_maps',
  }
  for (const [host, source] of Object.entries(hosts)) {
    const referred = getLandingAttribution('', `https://${host}/listing/doris-water-tanks?id=123`)
    assert.equal(referred.doris_campaign_source, source, host)
    assert.equal(referred.doris_campaign_medium, 'referral', host)
    assert.equal(referred.doris_campaign_name, '(not set)', host)
    assert.equal(referred.doris_page_referrer, `https://${host}/`, host)
  }
  const unknown = getLandingAttribution('?utm_source=sulekha&utm_medium=referral&utm_campaign=geo-2027', '')
  assert.equal(unknown.doris_campaign_source, '(direct)')
  assert.equal(unknown.doris_campaign_medium, '(none)')
  assert.equal(unknown.doris_campaign_name, '(not set)')
  const duplicated = getLandingAttribution('?utm_source=justdial&utm_source=indiamart&utm_medium=referral&utm_campaign=geo-2027', '')
  assert.equal(duplicated.doris_campaign_source, '(direct)')
  assert.equal(duplicated.doris_campaign_name, '(not set)')
  assert.equal(getLandingAttribution('', 'https://justdial.com.example.net/').doris_campaign_source, '(direct)')
})

test('the septic installation guide reports page type guide with fixed values (GEO-054)', () => {
  const allGuides = [...guideSlugs, 'septic-tank-installation-guide']
  assert.deepEqual(getContactEventPayload(event('whatsapp_chat', 'floating'), '/guides/septic-tank-installation-guide', slugs, allGuides), {
    event: 'doris_contact_click',
    doris_contact_method: 'whatsapp_chat',
    doris_contact_placement: 'floating',
    doris_page_type: 'guide',
    doris_product: '(none)',
    doris_enquiry_district: '(not set)',
  })
  assert.equal(getContactEventPayload(event('phone', 'guide_cta'), '/guides/septic-tank-installation-guide', slugs, guideSlugs), null)
})
