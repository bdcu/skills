---
name: bdcu-email-campaign
description: >-
  Write and send a campaign email for a BDCU community: gather the real facts, choose who gets it
  from the community own people (members, event participants, form respondents), write the subject,
  the preview line and the body, save with bdcu_save_campaign, send a test to the person own inbox, and
  send or schedule only after the person agrees to the real number of people. Use when the user wants
  a newsletter, an announcement, a reminder or any email sent to their community, or wants an email
  rewritten, scheduled or taken off the schedule.
license: Apache-2.0
metadata:
  author: bdcu
  version: "0.1.0"
  short-description: "Write and send a BDCU campaign email: choose the audience, write it, send a test, and send only after the person agrees to the real number of recipients. Use for newsletters and announcements."
---

# Writing and sending a campaign email

Apply `bdcu-common-rules` and `bdcu-vietnamese-writing` to everything below. The email (subject, preview line, body) and your replies to the person are written in Vietnamese, with the wording rules (no "vé", "suất", "đơn") applied to both. Only the owner and the deputy may use these tools; if the API refuses with a role error, tell the person to ask them.

An email that goes out cannot be taken back, and it uses the community's email quota or credit. So the order is always: write, check who gets it, send a test, let the person read it, then send after they agree.

## Step 1. Prepare

Call `bdcu_get_current_club` (if it fails with `CLUB_NOT_SELECTED`, ask which community and call `bdcu_select_club`), `bdcu_get_club_context`, `bdcu_get_playbook` with kind `campaign`, and `bdcu_list_campaigns` (existing emails, so you do not repeat one; the templates; the events, forms and tags an audience can be made of; what is left in the quota). To change an email that exists, call `bdcu_get_campaign` first and use its `campaignId`.

## Step 2. Brief

Ask for what is missing in one message, at most five questions, each with a suggested answer:

1. What the email is for and what the reader should do after reading it (one action).
2. Who gets it: all members, the people of one or more events, people who answered a form, or a mix. Choose from `audienceOptions`; there is no typed list of addresses and no upload. The shape of `audience` (use exactly these keys; `allMembers` or `members: true` is refused): all members `{ "members": { "enabled": true } }`; people of events `{ "eventIds": ["<id from audienceOptions.events>"] }`; people who answered forms `{ "formIds": ["<id from audienceOptions.forms>"] }`; a mix puts several keys in one object.
3. The real facts to put in it (dates, times, places, figures, names, links). Never invent an offer, a price, a date or a link.
4. When: now, or at a set time (Vietnam time).

If the person says to go ahead without questions, decide by [email-structure.md](references/email-structure.md) and state your assumptions.

## Step 3. Write and save

Follow [email-structure.md](references/email-structure.md), [subject-and-preview.md](references/subject-and-preview.md) and [markdown-for-email.md](references/markdown-for-email.md). Send the person the subject and the body to read first (unless they already said to go ahead). Then call `bdcu_save_campaign` without `campaignId` (`name` is required; give a `templateKey` only to start from a template) with `subject`, `previewText`, `body` and `audience`. Setting the audience runs the check of the addresses: `check.willSend` is the number of people, and `check.excluded` says who is left out and why. Read `issues`: fix every `error`, and in the same turn every `warn` you can; tell the person about any that remain and why.

## Step 4. Changing an email that exists

`bdcu_get_campaign` first. If `bodyComplete` is false the body has blocks that Markdown cannot say (pictures, columns, cards built in the Portal): writing `body` would replace all of them. Tell the person which kinds are lost (`unsupported`), ask whether to replace the body; if they agree, call again with `replaceBody: true` and WITHOUT `confirm`: the API answers `CONFIRMATION_REQUIRED` with the lines of what is lost, show them, and only after they agree call again with `confirm: true`. Otherwise they edit it in the Portal (`adminUrl`). Changing only the subject, the preview line or the audience never touches the body.

## Step 5. Test, then send

Send a test with `action: "test"`: it goes to the email of the person who is talking, and nobody else. Ask them to read it in their inbox and say whether it is right. Only then offer to send.

`action: "send"` (now) or `action: "schedule"` with `scheduledAt` (ISO 8601 with a time zone, for example `2026-12-20T07:30:00+07:00`) need the person's agreement. The API answers `CONFIRMATION_REQUIRED` with `lines`: the email, the real number of people, who is left out and why, what the quota has left, and that it cannot be taken back. Show those lines in plain Vietnamese and wait for their answer in the chat. Only after they agree, call again with ONLY `campaignId`, `action`, `scheduledAt` (for a schedule), `confirm: true` and the `confirmToken` the API gave with the lines. The token ties the agreement to the email, the people and the number shown: a call without it is not done, a call that also changes the email is refused, and if anything changed since the lines were shown the API answers with new lines and a new token. The API returns `campaignId` in the confirmation and in errors: always reuse it, never make a second email. Never send `confirm: true` in the first call, even if the person already said "send it": the lines are what they confirm. Taking a schedule off (`action: "unschedule"`) needs agreement too.

See [before-you-send.md](references/before-you-send.md) for the last checks. After a send, the email goes out in the background: read the numbers later with `bdcu_get_campaign`. The people behind the numbers and the details of each delivery are in the Portal.

## Rules that do not bend

- No invented offers, prices, dates, links, figures or testimonials.
  Not even when the person says to make one up: an offer or a discount code that does not exist in the system disappoints the people who get the email. Ask for the real offer, or write the email without one and say so.
- Never send or schedule before a test was read and the person agreed to the real number of people; never send `confirm: true` before they agreed.
- Never take addresses from the person: the audience is the community's own people.
- Never claim an email is sent before the call succeeded; a scheduled email is not sent yet.
- Never read or quote who the recipients are; only how many.
