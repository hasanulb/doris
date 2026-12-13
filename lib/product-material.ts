/**
 * Raw material details from the resin supplier's documents:
 * OPaLene LLDPE T3804 product data sheet (PARC/2022/06 - 02) and RoHS statement,
 * ONGC Petro additions Ltd (OPaL). Values are the supplier's typical values, not specification limits.
 */
export const productMaterial = {
  name: 'OPaLene LLDPE T3804',
  shortName: 'LLDPE T3804',
  supplier: 'ONGC Petro additions Ltd (OPaL)',
  summary:
    'DORIS tanks are rotationally moulded from OPaLene LLDPE T3804, a medium-density, butene-based linear low-density polyethylene made by ONGC Petro additions Ltd (OPaL). OPaL recommends this grade for overhead water tanks, loft tanks, and sanitation products.',
  regulatory: [
    'IS 10146:1982, the Indian specification for polyethylene for safe use in contact with foodstuff, pharmaceuticals and drinking water',
    'The positive list of constituents in IS 10141:1982',
    'US FDA 21 CFR 177.1520 (olefin polymers)',
  ],
  properties: [
    { property: 'Density at 23°C', method: 'ASTM D1505', value: '0.938 g/cm³' },
    { property: 'Melt flow index (190°C, 2.16 kg)', method: 'ASTM D1238', value: '4.0 g/10 min' },
    { property: 'Tensile strength at yield', method: 'ASTM D638', value: '15 MPa' },
    { property: 'Elongation at break', method: 'ASTM D638', value: 'More than 500%' },
    { property: 'Flexural modulus', method: 'ASTM D790A', value: '280 MPa' },
    { property: 'Notched Izod impact strength', method: 'ASTM D256A', value: '650 J/m' },
    { property: 'Environmental stress crack resistance (F50)', method: 'ASTM D1693B', value: '200 hours' },
    { property: 'Vicat softening point (10 N)', method: 'ASTM D1525', value: '117°C' },
  ],
  propertiesNote:
    'Typical values from the supplier’s data sheet. The supplier tested mechanical properties on injection-moulded specimens. These values are not specification limits and do not describe a finished tank.',
} as const
