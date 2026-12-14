/**
 * GEO-046 guide pages. The text is the version DORIS Management approved on 14 December 2026.
 * Do not change wording, numbers, claims or links without the AI Digital Growth Manager's approval.
 *
 * Inline markup in text fields: **bold**, *italic* and [link text](/path or https://url).
 */

export type GuideBlock =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: { text: string; items?: string[] }[] }
  | { type: 'table'; caption: string; columns: string[]; rows: string[][] }

export type GuideSection = { heading: string; blocks: GuideBlock[] }

export type Guide = {
  slug: string
  metaTitle: string
  metaDescription: string
  title: string
  shortAnswer: string
  sections: GuideSection[]
  faqs: { question: string; answer: string }[]
  sources: string[]
}

/** Release date, shown as "Last reviewed" and used for datePublished and dateModified. */
export const guidesReviewedDate = '2026-12-14'

const priceSection: GuideSection = {
  heading: 'Price',
  blocks: [{ type: 'p', text: 'Call or WhatsApp DORIS on 095628 45000 for current prices and availability.' }],
}

export const guides: Guide[] = [
  {
    slug: 'how-to-clean-water-tank',
    metaTitle: 'How to Clean a Water Tank at Home, Step by Step | DORIS',
    metaDescription:
      'A safe way to clean a plastic overhead water tank, based on WHO guidance: drain, scrub, rinse, disinfect and refill. Plus how often to do it.',
    title: 'How to clean a water tank at home',
    shortAnswer:
      'drain the tank, scrub the inside with mild detergent and warm water, rinse until no detergent is left, disinfect with a chlorine product, then drain and refill. Look inside the tank regularly, and clean it whenever you see sediment, slime or algae, or the water smells or tastes wrong. DORIS recommends a full clean at least twice a year: before the monsoon and after it.',
    sections: [
      {
        heading: 'How often should you clean a water tank?',
        blocks: [
          {
            type: 'p',
            text: 'We found no national Indian rule that sets a fixed cleaning interval for a home water tank. India’s manual for water supply operators (CPHEEO, 2005) says routine inspection is the best way to decide when a tank needs cleaning. It adds that how often depends on how much silt builds up, whether a slimy film (biofilm) forms, and what water-quality tests show. Some cities set their own rules: news reports say Mumbai’s municipal corporation asks housing societies to clean and disinfect their tanks at least twice a year.',
          },
          { type: 'p', text: 'DORIS recommends a full clean at least twice a year, before the monsoon and after it. Clean straight away if:' },
          {
            type: 'ul',
            items: [
              'the water looks cloudy, or smells or tastes odd;',
              'you see sediment, slime, algae, insects or a dead animal in the tank;',
              'there has been a flood, the lid was left open, or the plumbing was repaired.',
            ],
          },
        ],
      },
      {
        heading: 'What you need',
        blocks: [
          {
            type: 'ul',
            items: [
              'Rubber gloves, boots and eye protection.',
              'A nylon brush on a long handle, so you can scrub without climbing in.',
              'Mild detergent (household washing powder works) and warm water.',
              'Buckets, a hose and a clean cloth.',
              'A chlorine disinfectant for drinking water, such as bleaching powder.',
            ],
          },
          {
            type: 'p',
            text: 'Do not use wire brushes or metal scrapers, which can scratch the plastic. Avoid acids, kerosene and solvents. The [Easy Clean](/products/easy-clean-tank) warranty does not cover damage caused by chemicals.',
          },
        ],
      },
      {
        heading: 'Step by step',
        blocks: [
          {
            type: 'ol',
            items: [
              { text: '**Plan.** Store enough water for the day, then switch off the pump or close the inlet. Pick a time when the household uses little water.' },
              { text: '**Drain.** Empty the tank through its drain valve, or through the outlet and taps, and scoop out any sediment left at the bottom. Send the water to a drain, well away from your well, ponds and food plants.' },
              { text: '**Scrub.** Scrub the walls, the floor and the underside of the lid with detergent and warm water. Do not use boiling water: India’s standard for polyethylene water tanks (IS 12701) designs them for water between 1°C and 50°C.' },
              { text: '**Rinse.** Rinse with clean water until no trace of detergent is left, then drain again.' },
              {
                text: '**Disinfect.** Fill the tank about a quarter full with clean water and add the disinfectant. Then fill it completely, close the lid and leave it for 24 hours. This is the method in the WHO’s technical note on cleaning water tanks.',
                items: [
                  'The WHO note uses 80 g of high-strength calcium hypochlorite (60–80% chlorine) for every 1,000 L of tank capacity.',
                  'Household bleaching powder is much weaker, at about 25–34% chlorine (CPHEEO), so do not use the same weight.',
                  'Follow the dose on the product label, or ask your local health inspector or primary health centre.',
                ],
              },
              { text: '**Drain and refill.** Drain the chlorinated water away from plants, wells and ponds. Refill with drinking water, wait about 30 minutes and drain once more, then refill for use.' },
              { text: '**Close the lid tightly.** A tank’s light-blocking layers work only when the lid is closed, and the lid keeps out dust, insects and birds.' },
            ],
          },
        ],
      },
      {
        heading: 'Stay safe',
        blocks: [
          {
            type: 'ul',
            items: [
              'Do not work on a roof alone, and use a secure ladder.',
              'Do not climb into a small tank. For a large tank that someone must enter, the WHO note says to blow fresh air in first, wear gloves, boots, a hat and glasses, and keep a second person at the opening the whole time.',
              'Wear gloves and eye protection when you handle chlorine. Never mix chlorine products with acid cleaners or ammonia: the mixture releases a toxic gas.',
            ],
          },
        ],
      },
      {
        heading: 'Is there a self-cleaning water tank?',
        blocks: [
          {
            type: 'p',
            text: 'No tank cleans itself. “Self-cleaning” usually means a tank with a drain at its lowest point, so settled sediment can be flushed out.',
          },
          {
            type: 'p',
            text: 'The DORIS Easy Clean 5-Layer tank, also sold as the DORIS Self Clean tank, works this way. Its curved base guides settled sand and sediment towards a bottom drain, and opening the drain during routine checks removes loose sediment before it builds up. This reduces cleaning effort, but it does not replace inspection and periodic cleaning. The tank body has a 10-year limited warranty against manufacturing defects, subject to the warranty card terms, and the warranty depends on following the recommended maintenance.',
          },
        ],
      },
      {
        heading: 'Keep the tank cleaner between cleans',
        blocks: [
          {
            type: 'ul',
            items: [
              'Keep the lid closed.',
              'If your tank has a bottom drain, open it briefly during your regular checks.',
              'Fix leaks and keep the area around the tank clean.',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I use bleaching powder to disinfect my water tank?',
        answer:
          'Yes. Bleaching powder is a chlorine disinfectant used in Indian water supply. It is weaker than the calcium hypochlorite in the WHO method, so follow the dose on the label, and drain and rinse the tank before you use the water. Bleaching powder loses strength in storage, and CPHEEO advises against keeping it for more than three months.',
      },
      {
        question: 'Can I clean a plastic water tank with hot water?',
        answer: 'Use warm water, not boiling. IS 12701 designs polyethylene water tanks for water up to 50°C.',
      },
      {
        question: 'How soon can I use the water after cleaning?',
        answer:
          'In the WHO method, the chlorine stays in the tank for 24 hours. Then you drain, refill, wait about 30 minutes, drain again and refill for use.',
      },
      {
        question: 'Do I need a professional?',
        answer: 'Hire one for underground sumps, large tanks, or any tank you cannot reach safely.',
      },
    ],
    sources: [
      '[WHO Technical Note for Emergencies No. 3, *Cleaning and disinfecting water storage tanks and tankers* (WEDC for WHO, 2011)](https://inspectapedia.com/plumbing/Water-Storage-Tank-Ganker-Cleaning-WHO.pdf)',
      '[CPHEEO, *Manual on Operation and Maintenance of Water Supply Systems*, Ministry of Urban Development, 2005](https://www.pseau.org/outils/ouvrages/moud_in_manual_on_operation_maintenance_of_water_supply_system_2005.pdf): sections 6.2.1 and 7.3',
      '[IS 12701:1996, *Rotational moulded polyethylene water storage tanks*](https://law.resource.org/pub/in/bis/S03/is.12701.1996.pdf): clause 1.1',
      '[Mumbai Live, report on the BMC’s guidelines for cleaning housing-society tanks](https://www.mumbailive.com/en/civic/now-water-tanks-societies-will-be-cleaned-twice-guiding-policy-bmc-61634)',
      '[DORIS Easy Clean product page and warranty terms](/products/easy-clean-tank)',
    ],
  },
  {
    slug: '1000-litre-water-tank-size-guide',
    metaTitle: '1,000 Litre Water Tank: Who It Suits, Size and Weight | DORIS',
    metaDescription:
      'How many people a 1,000 L tank serves, the space and weight to plan for, and which DORIS tanks come in 1,000 L. Includes a simple sizing method.',
    title: 'Is a 1,000 litre water tank right for your home?',
    shortAnswer:
      'a 1,000 L tank holds about one to one and a half days of water for a family of five. This uses the planning figures in Indian Standard IS 1172: 135 to 200 L per person per day for city homes with flush toilets. The round DORIS 1,000 L tank is 1,080 mm across and 1,180 mm high. When full it holds about a tonne of water, so check that your roof slab or stand can carry it.',
    sections: [
      {
        heading: 'How much water does a household use?',
        blocks: [
          { type: 'p', text: 'IS 1172:1993 gives these planning figures for water supply in India:' },
          {
            type: 'table',
            caption: 'Planning figures for water supply in India, IS 1172:1993',
            columns: ['Where', 'Litres per person per day'],
            rows: [
              ['Small towns, house connection, no flush toilets', '70–100'],
              ['Towns of 20,000 to 1 lakh, with flush toilets', '100–150'],
              ['Cities over 1 lakh, with flush toilets', '150–200, of which 45 L is for flushing. Can be reduced to 135 for EWS and LIG housing'],
            ],
          },
          {
            type: 'p',
            text: 'These are planning figures, and your household may use more or less. A water meter, or a note of how quickly the tank empties over a week, gives your real figure.',
          },
        ],
      },
      {
        heading: 'Work out the size you need',
        blocks: [
          { type: 'p', text: '**Tank size = people × litres per person per day × days of storage**' },
          {
            type: 'p',
            text: 'One day of storage is enough if your pump fills the tank every day. Plan for two days if mains water comes on alternate days, or if power cuts stop the pump.',
          },
          {
            type: 'p',
            text: 'For example, a family of four using 135 L each needs 540 L a day. One day of storage needs 540 L, so a 750 L tank is enough. Two days need 1,080 L, which is more than a 1,000 L tank holds: choose 1,500 L, or refill the 1,000 L tank every day.',
          },
          {
            type: 'table',
            caption: 'Daily use and how long a full 1,000 L tank lasts',
            columns: ['People', 'Daily use at 135 L each', 'Daily use at 200 L each', 'Days a full 1,000 L tank lasts at 135 L', 'Days at 200 L'],
            rows: [
              ['2', '270 L', '400 L', '3.7', '2.5'],
              ['3', '405 L', '600 L', '2.5', '1.7'],
              ['4', '540 L', '800 L', '1.9', '1.3'],
              ['5', '675 L', '1,000 L', '1.5', '1.0'],
              ['6', '810 L', '1,200 L', '1.2', '0.8'],
            ],
          },
        ],
      },
      {
        heading: 'Will it fit?',
        blocks: [
          {
            type: 'table',
            caption: 'Outside size of DORIS 1,000 L tanks',
            columns: ['DORIS 1,000 L tank', 'Outside size'],
            rows: [
              ['[Premium 3 Layer, White](/products/overhead-water-tank) (round)', '1,080 mm diameter × 1,180 mm high'],
              ['[Premium Capsule 3 Layer, White](/products/capsule-tank)', '1,500 mm long × 920 mm wide × 1,035 mm high'],
            ],
          },
          {
            type: 'p',
            text: 'The capsule is 145 mm lower than the round tank, so it suits lofts and stands with little headroom. For the 2 Layer, [Easy Clean](/products/easy-clean-tank) and [4 Layer Foam](/products/four-layer-foam-tank) tanks, ask DORIS for the outside size; the 50 mm foam layer makes the 4 Layer Foam tank’s wall thicker. Leave room above the tank to open the lid and connect the pipes.',
          },
        ],
      },
      {
        heading: 'Plan for the weight',
        blocks: [
          {
            type: 'p',
            text: 'A litre of water weighs about 1 kg, so a full 1,000 L tank holds about 1,000 kg of water, plus the tank itself (the Easy Clean lists 36 kg).',
          },
          {
            type: 'ul',
            items: [
              'Ask a structural engineer or an experienced mason to confirm that the slab or stand can carry the load.',
              'Place the tank on a firm, level base.',
              'Easy Clean comes with a support stand. Inspect it for rust, and repaint it with anti-corrosion paint at least every three years.',
            ],
          },
        ],
      },
      {
        heading: '500 L, 1,000 L or 1,500 L?',
        blocks: [
          { type: 'p', text: 'At 135 L per person per day:' },
          {
            type: 'ul',
            items: [
              '500 L lasts a couple about 1.9 days, or a family of four about 0.9 days.',
              '1,000 L lasts a family of four about 1.9 days.',
              '1,500 L lasts a family of four about 2.8 days, or a family of six about 1.9 days.',
            ],
          },
        ],
      },
      {
        heading: 'Which DORIS tanks come in 1,000 L?',
        blocks: [
          {
            type: 'table',
            caption: 'DORIS tanks available in 1,000 L',
            columns: ['Tank', 'What is different'],
            rows: [
              ['Premium 3 Layer, White', 'Three-layer wall with a UV-stabilised outer layer; published dimensions for every size'],
              [
                'Premium 2 Layer, [Black](/products/black-2-layer-tank) or [Blue](/products/blue-2-layer-tank)',
                'Two-layer wall with a UV-stabilised exterior',
              ],
              ['Easy Clean 5-Layer', 'Curved base and bottom drain for flushing out sediment; support stand supplied; 10-year limited warranty on the tank body'],
              ['Premium 4 Layer Foam', '50 mm PUF insulation that reduces heat transfer through the wall'],
              ['Premium Capsule 3 Layer', 'Low, horizontal shape for limited headroom'],
            ],
          },
          { type: 'p', text: 'The [Cool Tank](/products/cool-tank)’s capacities are not listed, so ask DORIS.' },
        ],
      },
      priceSection,
    ],
    faqs: [
      {
        question: 'Is a 1,000 litre tank enough for a family of four?',
        answer:
          'Yes, for a day with some to spare. At 135 L per person per day, a family of four uses 540 L, so a full 1,000 L tank lasts about 1.9 days.',
      },
      {
        question: 'How heavy is a full 1,000 litre tank?',
        answer: 'About a tonne of water plus the tank. Have the roof slab or stand checked before you install it.',
      },
      {
        question: 'What size is a 1,000 litre tank?',
        answer:
          'The round DORIS 3 Layer tank is 1,080 mm in diameter and 1,180 mm high. The DORIS capsule is 1,500 × 920 × 1,035 mm.',
      },
    ],
    sources: [
      '[IS 1172:1993, *Basic requirements for water supply, drainage and sanitation*](https://law.resource.org/pub/in/bis/S03/is.1172.1993.pdf): clause 4.1',
      'DORIS product pages: dimension tables, the Easy Clean listed weight and stand care, and the 4 Layer Foam insulation',
    ],
  },
  {
    // Release gate: publish only once the factory confirms each model's liquid capacity and a
    // "Liquid capacity (L)" column is added to the model table below.
    slug: 'septic-tank-size-guide',
    metaTitle: 'Septic Tank Size for a House in Kerala: How to Choose | DORIS',
    metaDescription:
      'Size a septic tank by users or daily flushes, using IS 2470 and Kerala’s rules on distance from wells. Plus what can go in and when to empty it.',
    title: 'How to choose a septic tank size for your home',
    shortAnswer:
      'size a septic tank by how many people use it, or by how many times the toilets are flushed in a day. The Indian standard IS 2470 gives sizes by number of users, and DORIS rates its tanks by daily flushes. In Kerala’s municipalities, the tank must be at least 7.5 m from any well used for drinking or household water, and at least 1.2 m from the plot boundary.',
    sections: [
      {
        heading: 'What a septic tank is for',
        blocks: [
          {
            type: 'p',
            text: 'A septic tank treats toilet waste. IS 2470 says bath and kitchen water (sullage) normally goes to a separate soak pit or dispersion trench, not into the septic tank. The liquid that leaves the tank must not go into an open drain, a canal or a pond without further treatment. It normally goes to a soak pit.',
          },
        ],
      },
      {
        heading: 'Size by number of users (IS 2470)',
        blocks: [
          {
            type: 'p',
            text: 'IS 2470 (Part 1):1985 recommends these sizes for homes with up to 20 users. The sizes assume toilet waste only.',
          },
          {
            type: 'table',
            caption: 'Recommended septic tank sizes for up to 20 users, IS 2470 (Part 1):1985',
            columns: ['Users', 'Length × width (m)', 'Liquid depth, emptied every year (m)', 'Liquid depth, emptied every 2 years (m)'],
            rows: [
              ['5', '1.5 × 0.75', '1.0', '1.05'],
              ['10', '2.0 × 0.90', '1.0', '1.40'],
              ['15', '2.0 × 0.90', '1.3', '2.00'],
              ['20', '2.3 × 1.10', '1.3', '1.80'],
            ],
          },
          { type: 'p', text: 'The standard also sets these minimums:' },
          {
            type: 'ul',
            items: ['a width of 750 mm;', 'a liquid depth of 1 m;', 'a liquid capacity of 1,000 L;', '300 mm of free space above the liquid.'],
          },
          { type: 'p', text: 'For more than 20 users, or for a building other than a home, ask an engineer to calculate the size.' },
        ],
      },
      {
        heading: 'Size by daily flushes (how DORIS rates its tanks)',
        blocks: [
          {
            type: 'p',
            text: 'Count the flushes your household makes in a day. For example, a family of five who each use the toilet four times a day at home makes about 20 flushes. Pick the model whose range covers your count. If you fall between two sizes, ask DORIS before you order.',
          },
          {
            type: 'table',
            caption: 'DORIS septic tank models by daily flushes',
            columns: ['Model', 'Daily flushes', 'Outside size (mm)', 'Manholes'],
            rows: [
              ['[D Series](/products/septic-tank) D3', '15–20', '2,150 long, 700 diameter', '2 × 400 mm'],
              ['D Series D2', '25–35', '2,400 long, 780 diameter', '2 × 400 mm'],
              ['D Series D1', '35–45', '2,500 long, 850 diameter', '2 × 400 mm'],
              ['[UG Series](/products/septic-tank-ug-series) UGS 1', '25–30', '2,020 × 890 × 1,020 high', '2 × 400 mm'],
              ['UG Series UGS 2', '35–45', '2,500 × 900 × 1,030 high', '2 × 400 mm'],
              ['UG Series UGS 3', '55–65', '2,400 × 1,000 × 1,200 high', '2 × 400 mm'],
              ['UG Series UGS 4', '70–80', '2,500 × 1,250 × 1,500 high', '2 × 600 mm'],
            ],
          },
        ],
      },
      {
        heading: 'Where the tank can go: Kerala rules',
        blocks: [
          {
            type: 'p',
            text: 'Rule 75(2)(iv) of the Kerala Municipality Building Rules, 2019 says no septic tank, soak pit, leach pit, refuse pit or earth closet may be built within 7.5 m of any existing well used for drinking or household water, or within 1.2 m of the plot boundaries. The 7.5 m rule therefore covers the soak pit as well as the tank.',
          },
          {
            type: 'p',
            text: 'Rule 79 requires a septic tank designed to IS 2470 for new buildings above 100 m² of built-up area, unless the building is connected to a sewer or a treatment plant.',
          },
          {
            type: 'p',
            text: 'If you live in a panchayat area, the Kerala Panchayat Building Rules apply. Confirm the distances with your panchayat before you dig.',
          },
        ],
      },
      {
        heading: 'What should not go into a septic tank',
        blocks: [
          {
            type: 'p',
            text: 'A septic tank works by natural (anaerobic) breakdown. IS 2470 warns that large amounts of detergent, grease or disinfectant upset that process. So avoid pouring floor cleaners, acids or cooking oil down the toilet in quantity.',
          },
        ],
      },
      {
        heading: 'When to empty it',
        blocks: [
          { type: 'p', text: 'According to IS 2470:' },
          {
            type: 'ul',
            items: [
              'Desludging every six months or every year is desirable.',
              'A small household tank that is not overloaded can be cleaned at least once every two years.',
              'Empty the tank when the scum and sludge together fill more than half its depth.',
              'Leave about 25 mm of sludge behind to restart the breakdown.',
              'Avoid handling sludge by hand. Use a desludging (suction) tanker.',
              'Do not spread the sludge on the ground nearby.',
            ],
          },
        ],
      },
      priceSection,
    ],
    faqs: [
      {
        question: 'What size septic tank does a family of five need?',
        answer:
          'IS 2470 gives 1.5 m × 0.75 m with 1.0 m of liquid depth if the tank is emptied every year. By flushes, about 20 a day falls in the D3 range of 15 to 20.',
      },
      {
        question: 'How far must a septic tank be from a well in Kerala?',
        answer:
          'At least 7.5 m in municipal areas, under KMBR 2019 rule 75(2)(iv), and the same distance applies to the soak pit. In a panchayat, confirm with the panchayat office.',
      },
      {
        question: 'Can kitchen and bathroom water go into the septic tank?',
        answer: 'IS 2470 says no. That water normally goes to a separate soak pit.',
      },
    ],
    sources: [
      '[IS 2470 (Part 1):1985, *Installation of septic tanks: design criteria and construction*](https://law.resource.org/pub/in/bis/S03/is.2470.1.1985.pdf): clauses 3.1.2–3.1.4, 3.4.5.1, Table 5 and 5.1–5.4',
      '[Kerala Municipality Building Rules, 2019](https://buildingpermit.lsgkerala.gov.in/Content/Rules/2019_kmbr.pdf): rules 75(2)(iv) and 79 (LSGD copy)',
      'DORIS D Series and UG Series product pages',
    ],
  },
  {
    slug: 'what-is-lldpe-water-tank',
    metaTitle: 'What Is LLDPE? Why Water Tanks Are Made From It | DORIS',
    metaDescription:
      'What LLDPE is, how rotational moulding turns it into a water tank, what IS 10146 and IS 12701 cover, and how to check a tank maker’s material claims.',
    title: 'What is LLDPE, and why are water tanks made from it?',
    shortAnswer:
      'LLDPE (linear low-density polyethylene) is a tough, flexible plastic. Plastic water tanks are made by rotational moulding, which melts polyethylene powder inside a turning mould to form a one-piece tank. Two Indian standards are worth knowing: IS 10146 covers polyethylene material that is safe in contact with drinking water, and IS 12701 covers the finished tank. A resin that meets the first does not make a tank certified to the second.',
    sections: [
      {
        heading: 'What is LLDPE?',
        blocks: [
          {
            type: 'p',
            text: 'Polyethylene is made by joining ethylene molecules into long chains. In LLDPE, a small amount of a second ingredient, such as butene, adds short side branches along a straight (linear) chain. That structure makes the plastic tough and resistant to cracking.',
          },
          {
            type: 'p',
            text: 'DORIS tanks are made from OPaLene LLDPE T3804, a butene-based grade made by ONGC Petro additions Ltd (OPaL). Its typical density is 0.938 g/cm³, which the supplier describes as medium density. OPaL recommends this grade for overhead water tanks, loft tanks and sanitation products.',
          },
        ],
      },
      {
        heading: 'Why tanks are made from it',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Tough:** the supplier’s data sheet for T3804 lists more than 500% elongation at break and a notched Izod impact strength of 650 J/m. These are typical values measured on test pieces, not on a finished tank.',
              '**Rust-free:** polyethylene does not rust or corrode.',
              '**One piece:** rotational moulding forms the whole tank in a single piece, with no welded seams.',
              '**Light:** the DORIS [Easy Clean](/products/easy-clean-tank) 1,000 L tank, for example, lists 36 kg.',
            ],
          },
        ],
      },
      {
        heading: 'How rotational moulding works',
        blocks: [
          {
            type: 'ol',
            items: [
              { text: 'Polyethylene powder is weighed into a hollow mould.' },
              { text: 'The mould is heated while it turns slowly on two axes.' },
              { text: 'The powder melts and coats the inside of the mould evenly.' },
              { text: 'The mould is cooled and the tank is taken out.' },
            ],
          },
          { type: 'p', text: 'Multi-layer tanks are usually made by adding the powder for each layer in turn.' },
        ],
      },
      {
        heading: 'What the layers do',
        blocks: [
          {
            type: 'table',
            caption: 'Tank wall layers and their purpose',
            columns: ['Layer', 'Purpose, as DORIS describes its tanks'],
            rows: [
              ['UV-stabilised outer layer', 'Faces the sun on rooftops'],
              ['Black or light-blocking layer', 'Limits light reaching the water, which helps inhibit algae growth'],
              ['White inner layer', 'Makes it easier to see the water and inspect the tank'],
              ['Foam layer ([4 Layer Foam](/products/four-layer-foam-tank) only)', '50 mm PUF insulation reduces heat transfer through the wall'],
            ],
          },
          { type: 'p', text: 'The layers block light only when the lid is closed.' },
        ],
      },
      {
        heading: 'IS 10146 and IS 12701: material and tank',
        blocks: [
          {
            type: 'p',
            text: 'IS 10146:1982 is the Indian specification for polyethylene for safe use in contact with foodstuffs, pharmaceuticals and drinking water. It applies to the raw material. OPaL states that T3804 meets IS 10146:1982, the positive list of constituents in IS 10141, and US FDA 21 CFR 177.1520. These are the supplier’s statements about the resin, not certifications of a finished tank.',
          },
          {
            type: 'p',
            text: 'IS 12701:1996 is the Indian standard for rotationally moulded polyethylene water storage tanks. Among other things, it requires that:',
          },
          {
            type: 'ul',
            items: [
              'the material does not give the water any taste, colour or smell, and is not toxic;',
              'the plastic contains only approved antioxidants;',
              'recycled material is limited to 10% of the maker’s own clean rework, with no other recycled material or filler;',
              'outdoor tanks contain 2–3% carbon black;',
              'the compounded material passes migration tests under IS 10146.',
            ],
          },
          { type: 'p', text: 'The standard designs tanks for water between 1°C and 50°C and does not cover underground use.' },
          {
            type: 'p',
            text: 'A tank may carry the ISI mark for IS 12701 only if its maker holds a licence from the Bureau of Indian Standards (BIS). The DORIS website makes no ISI or ISO claim.',
          },
        ],
      },
      {
        heading: 'How to check a tank maker’s material claims',
        blocks: [
          {
            type: 'ul',
            items: [
              '**Resin:** ask for the resin grade, the supplier and the data sheet. A maker that knows its material can tell you.',
              '**“Food grade”:** treat the phrase on its own with care. Ask which standard it refers to, and whether it covers the resin or the finished tank.',
              '**“Virgin” material:** IS 12701 allows up to 10% of the maker’s own clean rework and no other recycled material.',
              '**ISI claims:** ask for the BIS licence number.',
              '**Warranty:** ask for the written warranty card and read what it excludes.',
            ],
          },
        ],
      },
      {
        heading: 'Caring for an LLDPE tank',
        blocks: [
          {
            type: 'ul',
            items: [
              'Keep the water below 50°C.',
              'Use a nylon brush, not a wire one, and avoid solvents, kerosene and acids.',
              'Keep the lid closed.',
              'Stand the tank on a firm, level base.',
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Is LLDPE safe for drinking water?',
        answer:
          'IS 10146 is the Indian specification for polyethylene for safe contact with drinking water. Ask the tank maker which standard its resin meets and who states it. For DORIS, the resin supplier OPaL states that T3804 meets IS 10146:1982.',
      },
      {
        question: 'What is the difference between LLDPE and HDPE?',
        answer: 'Both are polyethylene. HDPE is denser and stiffer, while LLDPE is more flexible and tougher.',
      },
      {
        question: 'The data sheet says 117°C. Can the tank hold hot water?',
        answer:
          'No. The Vicat softening point of 117°C is a laboratory test of the resin, not a working temperature. IS 12701 designs polyethylene water tanks for water up to 50°C.',
      },
    ],
    sources: [
      'OPaL, OPaLene LLDPE T3804 product data sheet (PARC/2022/06-02), as published on the DORIS website',
      '[IS 12701:1996 with amendments](https://law.resource.org/pub/in/bis/S03/is.12701.1996.pdf): clauses 1.1, 1.1.1, 3.1, 4.1–4.3 and 7.6',
      'DORIS product pages: layer descriptions, the Easy Clean weight and the 4 Layer Foam insulation',
    ],
  },
]

export const getGuideBySlug = (slug: string) => guides.find((guide) => guide.slug === slug)
