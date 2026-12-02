---
name: bdcu-event-writing
description: >-
  Build, price and make public an event for a BDCU community: gather the real facts, write the
  description and the program, set up the registration options with their prices and places, save
  everything with bdcu_save_event, fix the structure review, and make the event public only after the
  person agrees. Use when the user wants an event created, changed, priced, rescheduled, made public
  or taken back to draft.
license: Apache-2.0
metadata:
  author: bdcu
  version: "0.1.0"
  short-description: "Build, price and publish a BDCU event: facts, description, registration options with prices, structure review. Goes public only after the person agrees. Use to create or change an event."
---

# Building an event

Apply `bdcu-common-rules` and `bdcu-vietnamese-writing` to everything below. The event (title, description, option names) and your replies to the person are written in Vietnamese, with the wording rules (no "vé", "suất", "đơn") applied to both.

An event has information (what, when, where or online), a description, a program, and registration options: each option is a way to join, with its own price and number of places. A free event with one option is the simplest case.

## Step 1. Prepare

Call `bdcu_get_current_club` (if it fails with `CLUB_NOT_SELECTED`, ask which community and call `bdcu_select_club`), `bdcu_get_club_context`, `bdcu_get_playbook` with kind `event`, and `bdcu_list_events` (existing events, so you do not repeat one). To change an event that exists, call `bdcu_get_event` first and use the ids it returns.

## Step 2. Brief

Ask for what is missing in one message, at most five questions, each with a suggested answer:

1. What the event is, for whom, and what a person gets from it.
2. When it starts and ends, with the date, and where it is (a place with its address) or whether it is online. For an online event the meeting link, which only the person can give.
3. Whether people join freely or in groups with different prices or limited places (see [registration-options.md](references/registration-options.md)). Do not propose a price yet.
4. Whether registration closes before the event starts.

If the person says to go ahead without questions, decide by [event-description.md](references/event-description.md) and state your assumptions. Never invent dates, places, meeting links, prices, places left, sponsors or prizes.

## Step 3. Write and save

- Write the description in Markdown with [event-description.md](references/event-description.md), and the program with [schedule.md](references/schedule.md) (`schedule`, times in HH:mm local time).
- Cover: `bdcu_search_stock_images` with an English query about the event, sent as `coverUrl`; tell the person the picture is a temporary stock photo to replace in the Portal.
- Call `bdcu_save_event` without `eventId` (`title` and `startAt` are required; times with a time zone, Vietnam is +07:00). A draft may be saved at once without prices and without the meeting link of an online event: a new event without options gets one free option. Do not hold the draft back for the price or the link; save it, then ask for them in the same reply.
- Read `issues` in the result: fix every `error`, and in the same turn every `warn` you can; tell the person about any that remain and why.

## Step 4. Options and price

Follow [registration-options.md](references/registration-options.md). `options` is the WHOLE list of options wanted: one with an id from `bdcu_get_event` is changed, one without an id is made new, one left out is deleted (refused when people already registered; pause or close it instead). Always send the ids from `bdcu_get_event`. Send `priceVnd` and `maxSlots` only after the person chose them.

## Step 4b. Registration form

If the organisers need something the member profile does not hold (a size, a need, an emergency contact), add a registration form with `registrationForm` (see [registration-form.md](references/registration-form.md), and `bdcu-form-writing` for how to write the questions and its `references/block-format.md` for the exact shape of the blocks). Save the event and its options first, then the form; it asks nothing the profile already knows and has no charge. The answers are read in the Portal, not through the assistant. Blocks have the shape `{ "id": "size", "type": "single_choice", "label": "Size áo", "required": true, "options": ["S", "M", "L"] }` (more in `bdcu-form-writing`, `block-format.md`); the tool schema does not spell the fields out, the API checks them. No charge block: the price is on the option.

## Step 5. Changing an event that exists

`bdcu_get_event` first, then `bdcu_save_event` with `eventId` and only the fields to change. A new time or place of a public event notifies the people who registered; a new meeting link, code or passcode does not: tell the person to send it to the registered people themselves. Say so when asking. An event that was cancelled or has ended cannot be changed here. Cancelling, the payment account and the check-in are done by the person in the Portal (`adminUrl`).

## Step 6. Confirmation, and making it public

These need the person's agreement: any price or places set or changed (even on a draft), making the event public or taking it back to draft (`status: "published"` or `"draft"`), a new time or place of a public event, a new meeting link, code or passcode of a public event, changes to the options of a public event (a new option, reopening, approval, sales window), any change to the registration form of a public event or of an event that has registrants, dropping a question that has answers, switching the form off, any other edit of a public event, and deleting an option.

The API answers `CONFIRMATION_REQUIRED` with `lines` describing what will happen. Show those lines to the person in plain Vietnamese and wait for their answer in the chat. Only after they agree, call again with `confirm: true`. Never send `confirm: true` in the first call, even if the person already said "publish it": the lines are what they confirm.

Before making it public go through [publish-checklist.md](references/publish-checklist.md). An event with a price needs a payment account, which the person connects in the Portal (Tài chính); if `issues` shows `PAID_NO_ACCOUNT`, tell them so and send `adminUrl`. Taking an event back to draft does not tell the people who registered: say so when asking.

After the event is public, send `publicUrl`.

## Rules that do not bend

- No invented facts, prices, places, dates, meeting links, sponsors or prizes.
- Take ids from `bdcu_get_event`; never rebuild the options without them.
- Never set a price or places the person has not chosen; never send `confirm: true` before they agreed.
- Say that Pexels pictures are temporary.
