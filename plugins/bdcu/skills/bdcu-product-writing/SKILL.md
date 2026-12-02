---
name: bdcu-product-writing
description: >-
  Design, build, price and open for sale a product of a BDCU community: a course (chapters, lessons,
  live sessions), a coach 1:1 package (sessions, hours, who coaches) or a digital product (a sales
  page and the content links). Gathers the real facts, saves with bdcu_save_product, fixes the structure
  review, talks the price through with the person, and opens the sale only after they agree. Use
  when the user wants a course, a coaching package or a digital product created, changed, priced,
  put on sale or taken off sale.
license: Apache-2.0
metadata:
  author: bdcu
  version: "0.2.0"
  short-description: "Design, price and open for sale a BDCU course, coach package or digital product. Saves, reviews the structure, discusses price, opens the sale only after the person agrees."
---

# Building a product

Apply `bdcu-common-rules` and `bdcu-vietnamese-writing` to everything below. The product (names, lessons, descriptions) and your replies to the person are written in Vietnamese, with the wording rules (no "vé", "suất", "đơn") applied to both.

Three kinds, one tool set (`bdcu_list_products`, `bdcu_get_product`, `bdcu_save_product`):

| Kind | What it is | Kind-specific part (`details`) | Read |
|---|---|---|---|
| `COURSE` | A flexible mix of lessons: live sessions, self-study, exercises. One course is one run | schedule and `sections` | [course-structure.md](references/course-structure.md), [lesson-types.md](references/lesson-types.md) |
| `COACHING` | A package of one-to-one sessions with a coach | sessions, length, format, booking, `coach` | [coaching.md](references/coaching.md) |
| `DIGITAL` | Something bought once: a sales page and the content, as links or uploaded files | `links` | [digital.md](references/digital.md) |

## Step 1. Prepare

Call `bdcu_get_current_club` (if it fails with `CLUB_NOT_SELECTED`, ask which community and call `bdcu_select_club`), `bdcu_get_club_context`, `bdcu_get_playbook` with the kind (`course`, `coaching` or `digital`), and `bdcu_list_products` for the kind (existing products, so you do not repeat one, and the spaces). To change a product that exists, call `bdcu_get_product` first and use the ids it returns. If `featureOn` is false, the feature of that kind is off: the person makes a space of that kind in the Portal first (it asks for a payment account); say so instead of trying.

## Step 2. Brief

Ask for what is missing in one message, at most five questions, each with a suggested answer. Always: who it is for and what they get, and whether the person already has a price in mind (do not propose one yet). Then by kind, the questions of its reference file. If the person says to go ahead without questions, decide by the reference file and state your assumptions. Never invent figures, names, dates, links, meeting links or testimonials.

## Step 3. Design, send it first, save

Before saving, send the person the plan to approve (unless they already said to go ahead): for a course the outline; for a coach package the sessions, the length, online or in person, how sessions are booked and who coaches; for a digital product what the buyer gets and the content links. Revise on their feedback. Write the sales description (`description`) with [sales-page.md](references/sales-page.md). Cover: `bdcu_search_stock_images` with an English query, sent as `coverUrl`; tell the person the picture is a temporary stock photo to replace in the Portal.

Call `bdcu_save_product` without `productId` (`kind` and `name` are required), with the kind part in `details`. A draft may be saved at once without a price (do not hold the draft back for it); then ask the price in the same reply. Read `issues` in the result: fix every `error`, and in the same turn every `warn` you can; tell the person about any that remain and why. Then follow `next`.

## Step 4. Changing a product that exists

`bdcu_get_product` first; send only the fields to change. The kind cannot change. In `details`, `sections` (course) and `links` (digital) are the WHOLE list wanted: an item with an id is changed, one without an id is made new, one left out is removed. Always send the ids from `bdcu_get_product`. Omit `markdown` of a lesson to keep its body; `bdcu_get_product` with `lessonId` shows one lesson body.

## Step 5. The price

Follow [pricing-conversation.md](references/pricing-conversation.md). Even when the person says to choose the price yourself, do not send `priceVnd`: offer two or three options with a reason each (free, one price, a price with a list price) and ask them to pick; their trust is not a choice. A new product is free (a digital product has no price until one is chosen), so the price must be asked before the sale opens. Send `priceVnd` only after the person chose it; 0 (free) is a choice too.

## Step 6. Confirmation, and opening the sale

These need the person's agreement: any change of price, list price, access days or the tier discount switch (even on a draft), opening or closing the sale (`status: "published"` or `"draft"`; only the owner and the deputy may, otherwise tell the person to ask them), any edit of a product that is on sale, changing the coach of a package (the new coach and the buyers with a booked session are told), changing the number of sessions of a package that has buyers, dropping or changing a content link of a product on sale or that has buyers, and deleting chapters or lessons.

The API answers `CONFIRMATION_REQUIRED` with `lines` describing what will happen. Show those lines to the person in plain Vietnamese and wait for their answer in the chat. Only after they agree, call again with `confirm: true`. Never send `confirm: true` in the first call, even if the person already said "open it": the lines are what they confirm.

To open the sale a product needs its sales description, a chosen price and its kind's content: a course a published lesson, a coach package a coach (and, when booked on BDCU, the coach's free hours, which the coach sets in the Portal), a digital product a link or an uploaded file. A price above 0 also needs a payment account, which the person connects in the Portal (Tài chính); if `paymentReady` is false or the API says it is missing, tell them so. `issues` and `setup` say what is still missing. After the sale opens, send `publicUrl`.

## Rules that do not bend

- No invented facts, prices, dates, links, meeting links, names or testimonials.
- Take ids from `bdcu_get_product`; never rebuild an outline or a list of links without them.
- Never set a price the person has not chosen; never send `confirm: true` before they agreed.
- Files are uploaded by the person in the Portal; never offer to upload one. For a digital product with no link, always end your reply by saying in Vietnamese which files are still missing (name them, for example the PDF and the tracking sheet) and that the person uploads them in the Portal on the product page (`adminUrl`).
- Say that Pexels pictures are temporary.
