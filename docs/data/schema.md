# Data schema

## `card-dimensions.json`

- `schemaVersion`: schema identifier.
- `updated`: ISO date for the dataset snapshot.
- `records`: array of card size records.
- `records[].id`: stable identifier.
- `records[].label`: display name.
- `records[].games`: games or categories covered by the nominal size.
- `records[].widthMm`, `records[].heightMm`: nominal card dimensions in millimeters.
- `records[].widthIn`, `records[].heightIn`: display conversion in inches.
- `records[].verification`: `reference` or `manual-reviewed`.
- `records[].sources`: source entries with `label` and `url`.

## `accessories.json`

- `records[].kind`: `sleeve` or `toploader`.
- Sleeve records use `fitWidthMm` and `fitHeightMm`.
- Toploader records use `maxThicknessPt`, `outerWidthIn`, and `outerHeightIn`.
- `fitsCardIds`: card size IDs used by the client-side matcher.
- `verification`: same status values as the card dimension records.