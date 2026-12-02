---
name: bdcu-form-writing
description: >-
  Build, price and put online a form for a BDCU community: gather the real facts, design the questions
  (order, options, conditions, pages, any charge), save everything with bdcu_save_form, fix the structure
  review, and put the form online only after the person agrees. Also writes the registration form of
  an event (the registrationForm of bdcu_save_event). Use when the user wants a form, survey, sign-up or
  order form created, changed, put online, closed or given a charge.
license: Apache-2.0
metadata:
  author: bdcu
  version: "0.1.0"
  short-description: "Build and put online a BDCU form: design the questions, any charge, review the structure, publish only after the person agrees. Use for forms, surveys, sign-ups and event registration forms."
---

# Building a form

Apply `bdcu-common-rules` and `bdcu-vietnamese-writing` to everything below. The form (title, questions, options, texts) and your replies to the person are written in Vietnamese, with the wording rules (no "vé", "suất", "đơn") applied to both.

A form is a list of blocks in order: questions, text, page breaks, conditions that show a question only for some answers, and charges. Two kinds exist: a form of its own (this skill, `bdcu_save_form`) and the registration form of an event (the `registrationForm` field of `bdcu_save_event`, see [form-structure.md](references/form-structure.md)).

## Step 1. Prepare

Call `bdcu_get_current_club` (if it fails with `CLUB_NOT_SELECTED`, ask which community and call `bdcu_select_club`), `bdcu_get_club_context`, `bdcu_get_playbook` with kind `form`, and `bdcu_list_forms` (existing forms, so you do not repeat one). To change a form that exists, call `bdcu_get_form` first and use the ids it returns.

## Step 2. Brief

Ask for what is missing in one message, at most five questions, each with a suggested answer:

1. What the form is for and what the person does with the answers.
2. Who fills it: people signed in (the default), members only, or anonymous (no account kept; no file or profile questions).
3. The questions they already know they need, and anything the member profile already holds (do not ask it again).
4. Whether it opens and closes at set times, or stops after a number of answers.
5. Whether it collects money (see [charges.md](references/charges.md)). Do not propose an amount.

If the person says to go ahead without questions, decide by [form-structure.md](references/form-structure.md) and state your assumptions. Never invent dates, limits, amounts or names.

## Step 3. Design, send it first, save

The tool takes blocks in this shape (full fields in [block-format.md](references/block-format.md)); the API checks them, so the tool schema does not spell them out:

```json
[
  { "id": "name", "type": "short_text", "label": "Họ và tên", "required": true },
  { "id": "size", "type": "single_choice", "label": "Size áo", "required": true, "options": ["S", "M", "L"] },
  { "id": "show-l", "type": "logic", "when": { "questionId": "size", "op": "is", "value": "L" }, "show": ["note"] },
  { "id": "note", "type": "long_text", "label": "Ghi chú" },
  { "id": "fee", "type": "charge", "label": "Phí", "priceFrom": { "questionId": "size", "prices": { "S": 100000, "M": 120000, "L": 150000 } } }
]
```

Before saving, send the person the list of questions in order with their kind and options, the conditions and the pages (unless they already said to go ahead). Follow [question-writing.md](references/question-writing.md) and [logic-and-pages.md](references/logic-and-pages.md). Write the blocks exactly in the shape of [block-format.md](references/block-format.md): the `type` of a question is its kind (`short_text`, `single_choice`, ...), options are plain strings, a condition is its own `logic` block. Then call `bdcu_save_form` without `formId` (`title` is required) with the whole `blocks`. A draft may be saved at once without a charge or times; ask for them in the same reply. Read `issues` in the result: fix every `error`, and in the same turn every `warn` you can; tell the person about any that remain and why.

## Step 4. Changing a form that exists

`bdcu_get_form` first. `blocks` is the WHOLE content wanted: a block with an id from `bdcu_get_form` is changed, one with a new id is made, one left out is dropped. Always send the ids from `bdcu_get_form`. A question that already has answers keeps them when you drop it, but they stop showing in the form: the API asks the person first. The answers themselves are not readable through this service: the person reads them in the Portal (`adminUrl`).

## Step 5. Confirmation, and putting it online

These need the person's agreement: any charge added, changed or dropped (even on a draft), putting the form online or online again (`status: "published"`), closing it (`status: "closed"`), a change of audience, times or limit of a form that is online, and dropping a question that has answers.

The API answers `CONFIRMATION_REQUIRED` with `lines` describing what will happen. Show those lines to the person in plain Vietnamese and wait for their answer in the chat. Only after they agree, call again with `confirm: true`. Never send `confirm: true` in the first call, even if the person already said "publish it": the lines are what they confirm.

Go through [publish-checklist.md](references/publish-checklist.md) before putting it online. A form with a charge needs a payment account, which the person connects in the Portal (Tài chính); if `issues` shows `CHARGE_NO_ACCOUNT`, tell them so and send `adminUrl`. A form that is online cannot go back to draft: close it to stop taking answers. After it is online, send `publicUrl`. A form for people signed in sends a guest to sign in first; say so.

## Rules that do not bend

- No invented facts, amounts, times, limits or names.
- Take ids from `bdcu_get_form`; never rebuild the blocks without them.
- Never set a charge the person has not chosen; never send `confirm: true` before they agreed.
- Never ask for what the member profile already holds.
- Never claim to read or summarise the answers: they are not available here.
