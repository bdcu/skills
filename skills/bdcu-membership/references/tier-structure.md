# Structure of a tier

## What a tier has

- **Name**: short, at most 40 characters, says who it is for or what it is ("Hội viên Bạc", "Ban huấn luyện"). No marketing superlatives.
- **Description**: at most 300 characters, one or two sentences on who it is for and what changes for them.
- **Price per month** in VND. A tier at 0 is granted by the community by hand and not sold. The limits of paid and hand-granted tiers come from `bdcu_list_tiers`.
- **Terms of purchase**: 1, 3, 6 and 12 months. One month is always on and has no discount. A longer term is off until it is turned on, with a discount (in basis points: 1000 is 10%, at most 9000) or a fixed price for the whole term.
- **Benefits** (`benefitCatalog` says what can be added):
  - `custom`: a line of text the community delivers itself ("Áo thành viên"). With a cadence (`ONCE` or `MONTHLY`) and a quantity, the system counts how many times it was given.
  - `event_discount`: a discount on the fee of events. Up to five rules, each with a percentage (1% to 100%), an optional number of uses per month and an optional cap in VND per use.
  - `product_discount`: the same rules for products, each rule naming the kinds (courses, coach 1:1, digital products).

## How `bdcu_save_tier` takes it

Use exactly these field names. A 10% discount for three months is `discountBps: 1000`, never a percent field. The text of a custom benefit sits inside `config`:

```json
{
  "name": "Hội viên Bạc",
  "monthlyPriceVnd": 100000,
  "terms": [
    { "months": 1, "enabled": true, "discountBps": 0 },
    { "months": 3, "enabled": true, "discountBps": 1000 }
  ],
  "benefits": [{ "key": "custom", "config": { "text": "Áo thành viên" } }]
}
```

A benefit text is at most 80 characters: keep it short, and say what members get, not why it is good.

## Proposing a structure

Ask what the community already promises members and to whom, then propose the smallest set that says it: usually one or two tiers. For each, give the reason for the price you suggest from what the person told you, not from invented figures about other communities. Never make up a price, a discount or a benefit the person did not describe; a benefit is a promise the community must keep.

## Reading back

After saving, tell the person in a few lines: the name, the price per month, which terms are on and their discounts, the benefits in plain words, and whether it is on sale. A tier that was just made is not on sale.

## What changes for members, and when

- A new price or discount applies to the next purchase. People holding the tier keep their price until the term ends.
- A changed benefit reaches the people holding the tier at once.
- Stopping the sale or archiving keeps what holders already have until their term ends.
