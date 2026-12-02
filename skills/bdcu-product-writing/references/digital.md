# Digital product

A digital product is bought once and used by the buyer on their own: a training plan, a template, a pack of documents, a recording. The work here is the sales page, the price and where the content is. The files themselves are uploaded by the person in the Portal.

## Questions for the brief

1. What the buyer gets, in one sentence, and who needs it.
2. What the content is: documents, a spreadsheet, a video, a folder. If it is on a drive or a site, ask for the link. If it is a file on their computer, tell them to upload it in the Portal (`adminUrl`): you cannot upload it.
3. Whether the buyer keeps it forever or for a number of days (`accessDays`).
4. The price (do not propose one yet; 0 is free).

## Content (`details.links`)

`links` is the WHOLE list of links to the content: an item with an id from `bdcu_get_product` is changed, one without an id is made new, one left out is removed. Each link has a `title` the buyer reads and an `https` address the person gave; never make one up. Uploaded files are listed in `files` (read only) and are shown before the links.

A product on sale must keep at least one file or link, and dropping or changing a link of a product on sale needs the person's agreement (buyers see the new link at once).

## Example

```json
{
  "kind": "DIGITAL",
  "name": "Giáo án chạy 10km tám tuần",
  "summary": "Kế hoạch tập tám tuần cho người mới.",
  "description": "## Bên trong có gì

Lịch tập từng tuần...",
  "details": { "links": [{ "title": "Giáo án (PDF)", "url": "https://drive.example.com/giao-an" }] }
}
```

`details` takes only `links`. Use a link only if the person gave it; with no link, save the draft without `details` and tell them to upload the files in the Portal. Say it in your closing reply, always: name the files that are not in yet (for example the PDF and the sheet) and that the person uploads them in the Portal (`adminUrl`), because you cannot. Send no `priceVnd` until the person has chosen the price.

## Sales page and note after buying

Write the sales description with [sales-page.md](sales-page.md): what is inside (the real list), who it is for, what the buyer can do with it, how it is delivered. `afterPurchaseNote` tells the buyer how to use what they bought (open the link, which file to start with); the review warns when it is empty.

## Before the sale

`issues` says what is missing: `NO_CONTENT` (no file and no link yet), the sales description, the price (a digital product has no price until one is chosen) and the payment account for a price above 0.
