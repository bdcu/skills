---
name: bdcu-automation
description: >-
  Set up an automation for a BDCU community: pick the right template from the library, write the
  email it sends, and turn it on only after the person read the email and agreed to what the system
  will then do by itself. Use when the user wants the system to send an email on its own (a reminder
  before an event, a thank-you after one, a welcome to new members, a follow-up after a form), or
  wants such an automation changed, turned on or turned off.
license: Apache-2.0
metadata:
  author: bdcu
  version: "0.1.0"
  short-description: "Set up a BDCU automation: pick a template, write the email, and turn it on only after the person agrees. Use for reminders, thank-yous and welcomes sent by the system."
---

# Setting up an automation

Apply `bdcu-common-rules` and `bdcu-vietnamese-writing` to everything below. The email (subject, preview line, body) and your replies to the person are written in Vietnamese, with the wording rules (no "vé", "suất", "đơn") applied to both. Only the owner and the deputy may use these tools; if the API refuses with a role error, tell the person to ask them.

An automation is a rule: when something happens (a trigger), the system sends an email by itself. Once it is on, nobody presses send and a sent email cannot be taken back. So the order is always: choose a template, write the email, let the person read it, then turn it on after they agree to what the system will do.

## Step 1. Prepare

Call `bdcu_get_current_club` (if it fails with `CLUB_NOT_SELECTED`, ask which community and call `bdcu_select_club`) and `bdcu_list_automations`: what the community already has (so you do not repeat one and so you can warn about two emails to the same people) and the library of templates (key, name, trigger, when it fires). To change an automation that exists, call `bdcu_get_automation` first.

## Step 2. Brief

Ask for what is missing in one message, at most four questions, each with a suggested answer:

1. What the person wants to happen on its own, in one sentence ("nhắc người đã đăng ký trước sự kiện một ngày"). Match it to a template of the library by [templates.md](references/templates.md); say which one you chose and why. If no template fits, say so and send them to the Portal (`adminUrl`): you cannot build a new trigger, a branch or a wait here.
2. The real facts for the email (what to bring, where to go, a link). Never invent them.
3. Who it reaches, as the template defines it (for example every person registered to an event). Say it in plain words.

## Step 3. Make it, write the email

Call `bdcu_save_automation` with the `templateKey` (it is made OFF). Then write the email with [email-for-automation.md](references/email-for-automation.md): `bdcu_save_automation` with `automationId` and `email` (`subject`, `previewText`, `body` as Markdown). Use only the variables listed in `bdcu_get_automation` `variables`, for example `{{recipient.name|bạn}}` and `{{event.title}}`. The header and the footer of the email are kept; only the body is replaced. Read `issues`: fix every `error` and every `warn` you can in the same turn.

If `editable` is false (a branch or more than one email), you cannot change its email: say so and send the person to the Portal (`adminUrl`). When the email is the system email (`source: "template"`), you can write it the same way: the new version replaces the one the system sends for that trigger in this community, so tell the person it applies to every such email from now on, and that it is the same page as Email in the Portal.

## Step 4. Let the person read it, then turn it on

Show the subject and the body to the person and wait for their answer. Offer to turn it on only after they read it. Turning on (`enabled: true`) needs their agreement: the API answers `CONFIRMATION_REQUIRED` with `lines` describing what the system will do (when it fires, which email, for whom, whether another automation sends to the same people). Show those lines in plain Vietnamese and wait for their answer in the chat. Only after they agree, call again with `confirm: true` and the `confirmToken` of that answer, changing nothing else (another subject or body needs a new confirmation). Never send `confirm: true` in the first call, even if the person already said "turn it on": the lines are what they confirm. Turning off and changing the email of an automation that is on need the same agreement.

## Step 5. After

Say what will happen: "mỗi khi ..., hệ thống tự gửi ...". `bdcu_get_automation` shows how many emails it sent in 30 days; the list of runs and who got what is in the Portal. If `overlaps` is true, tell the person that some people may get two emails.

## Rules that do not bend

- No invented facts, offers, dates or links in the email. A discount code works only if it exists in the system, so never write one, not even when the person says to make one up: say it must be created first (in the Portal) and ask for the real code and discount, or leave the offer out.
- Never turn an automation on before the person read its email and agreed; never send `confirm: true` before they agreed.
- Never build or change a trigger, a branch or a wait from here; those are in the Portal.
- Never claim an automation is on before the call succeeded.
