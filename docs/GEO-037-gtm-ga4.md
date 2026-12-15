# GEO-037 · GTM and GA4 configuration for contact events

**Status:** documentation only. Nothing here has been applied. Publishing the GTM container or changing the GA4 property needs separate approval from DORIS Management.

The website change pushes one `doris_contact_click` event to the `dataLayer` when a visitor uses a contact option. It is pushed only with analytics consent `granted` and after the GTM script has loaded, so it follows the same consent gate as `doris_page_view`. Until the container below is published, these events go nowhere.

## Event the website pushes

```js
{
  event: 'doris_contact_click',
  doris_contact_method: 'phone',          // allow-listed values only
  doris_contact_placement: 'product_hero',
  doris_page_type: 'product',             // home | products | product | guide | district
  doris_product: 'easy-clean-tank',       // product slug, or '(none)'
  doris_enquiry_district: '(not set)'     // district only for whatsapp_form
}
```

| Parameter | Allowed values |
| --- | --- |
| `doris_contact_method` | `whatsapp_form`, `whatsapp_chat`, `phone`, `email`, `enquiry_link`, `google_reviews`, `google_write_review`, `dealer_phone`, `dealer_directions` (GEO-044, dealer buttons on district pages) |
| `doris_contact_placement` | `header`, `floating`, `about`, `contact_form`, `product_hero`, `product_cta`, `products_cta`, `reviews`, `footer`, `guide_cta` (GEO-046), `district_cta`, `district_dealer` (GEO-044) |
| `doris_page_type` | `home`, `products`, `product`, `guide` (GEO-046: the guide pages in `lib/guides.ts`, with `doris_product` `(none)`), `district` (GEO-044: the district pages in `lib/districts.ts`, with `doris_product` `(none)`). Contact clicks on other pages, including unknown `/guides/` and `/water-tanks/` paths and `/privacy`, push nothing, matching the `doris_page_view` scope. |
| `doris_product` | a slug from `lib/products.ts`, or `(none)` |
| `doris_enquiry_district` | `malappuram`, `kozhikode`, `kannur`, `kasaragod`, `other_kerala`, `outside_kerala`, or `(not set)` |

The event never carries a name, phone number, town, message, link `href`, link text, query string or URL. `whatsapp_form` means WhatsApp opened with the enquiry: the site cannot confirm that the visitor pressed send.

## Landing attribution values

`doris_page_view` and the GTM setup push carry only these fixed attribution values, from `getLandingAttribution` in `lib/analytics.ts`. Anything else gives `(direct)` / `(none)` / `(not set)`, and a duplicated parameter counts as missing. Raw URLs and query strings are never pushed. An approved referrer contributes only its origin, for example `https://www.justdial.com/`.

| Parameter | Allowed values |
| --- | --- |
| `doris_campaign_source` | `google`, `gemini`, `chatgpt`, `claude`, `facebook`, `instagram`, `bing`, `linkedin`, `youtube`, `whatsapp`, `justdial`, `indiamart`, `apple_maps`, `newsletter`, `dealer`, or `(direct)` |
| `doris_campaign_medium` | `organic`, `referral`, `social`, `paid_social`, `cpc`, `email`, `offline`, or `(none)` |
| `doris_campaign_name` | `geo-2027`, `gbp`, or `(not set)` |

GEO-045 added the directory listings, each with medium `referral`. Referrer hosts: `justdial.com` and `www.justdial.com` → `justdial`; `indiamart.com`, `www.indiamart.com`, `m.indiamart.com` and `dir.indiamart.com` → `indiamart`; `maps.apple.com` → `apple_maps`. Tagged listing links use `utm_source=<source>&utm_medium=referral&utm_campaign=geo-2027`.

## GTM (container `GTM-PNRXJQFT`, current recorded version 4)

1. **Data Layer Variables** (Data Layer Version 2, no default value):
   - `DLV - doris_contact_method` → `doris_contact_method`
   - `DLV - doris_contact_placement` → `doris_contact_placement`
   - `DLV - doris_page_type` → `doris_page_type`
   - `DLV - doris_product` → `doris_product`
   - `DLV - doris_enquiry_district` → `doris_enquiry_district`
2. **Trigger:** Custom Event, event name `doris_contact_click` (exact match), all custom events.
3. **Tag:** a Google Analytics: GA4 Event tag.
   - Event name: `doris_contact_click`.
   - Event parameters: the five parameters above, each mapped to its variable.
   - **Copy the existing `doris_page_view` tag's configuration:** the same Google tag / measurement ID `G-Z42QVEPRXW`, and the same `page_location`, `page_title` and `page_referrer` overrides, which read the sanitised `doris_page_location`, `doris_page_title` and `doris_page_referrer` values. GTM still holds those from the latest `doris_page_view` push. Don't rely on GA4 defaults: they would collect the raw page URL, including any query string.
   - Keep the existing destination settings: optional automatic event detection and user-provided data collection stay disabled, and advertising consent stays denied.
   - Trigger: the `doris_contact_click` trigger from step 2.

## GA4 property (`G-Z42QVEPRXW`)

1. Create five **event-scoped custom dimensions**:

   | Dimension name | Event parameter |
   | --- | --- |
   | Contact method | `doris_contact_method` |
   | Contact placement | `doris_contact_placement` |
   | Page type | `doris_page_type` |
   | Product | `doris_product` |
   | Enquiry district | `doris_enquiry_district` |

2. Mark `doris_contact_click` as a **key event** once it first appears in the property.

## Testing before publishing

- Use GTM Preview (Tag Assistant) against the **protected** Vercel Preview of the GEO-037 branch. Don't publish the container to test.
- Allow analytics on the Preview, then click a phone, email, WhatsApp, enquiry and Google reviews link, and submit the enquiry form with `window.open` stubbed or by closing WhatsApp without sending.
- In Tag Assistant, confirm that each click fires exactly one `doris_contact_click` tag with the expected parameters, and that `page_location` has no query string.
- Decline analytics and repeat. Nothing should fire, and GTM should not load.

## Rollback

Pause or remove the `doris_contact_click` tag and publish the previous container version. The custom dimensions can be archived in GA4. The website keeps pushing the event to the `dataLayer`, where it is inert without the tag.
