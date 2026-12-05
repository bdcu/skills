---
name: bdcu-club-setup
description: >-
  Make a new BDCU community when the person has none, then set up or fix its profile: name, short code, description, area, logo, cover,
  contact, links, colour set and font, community type; and manage its spaces (list, make, change who opens one, change the
  address, archive) and the post categories of a posts space (make, rename, order, change the address). Reads the
  settings first, asks for what is missing, saves with bdcu_save_club_settings or bdcu_save_space and asks the person to agree
  before changing the name, the short code, the community type or an address. Use when the user
  sets up a new community, fills in its profile or links, changes how it looks, or organises its spaces and post categories.
license: Apache-2.0
metadata:
  author: bdcu
  version: "0.1.9"
  short-description: "Create a BDCU community or set up its profile, links, look, spaces and post categories. Reads settings first and asks before changing the name, type or an address. Use to set up or fix a community."
---

# Setting up the community

Apply `bdcu-common-rules` and `bdcu-vietnamese-writing` to everything below. The description and your replies to the person are written in Vietnamese, with the wording rules (no "vé", "suất", "đơn") applied to both.

The settings are the base the other skills write on: the name, the description and the contact appear on the public pages, in emails and in what the assistant writes next. Only the owner and the deputy may change them; the manager may read.

## Step 0. The person has no community yet

If `bdcu_get_current_club` or `bdcu_list_my_clubs` shows there is none (or the person asks for a new one), make it with `bdcu_create_club`. First call `bdcu_list_my_clubs`: if the person already has a community with that name, say so and offer to work on it (`bdcu_select_club`) or ask for a different name; do not make a second one. Then ask in one message for the name, where it is active and what kind of community it is (default: a club), with a suggested answer for each; never invent them, and do not choose an address: the system derives it from the name and shows it in the confirmation. Call `bdcu_create_club` without `confirm`. The API answers `CONFIRMATION_REQUIRED` with `lines` (name, address, type, the welcome gift if the person still has it) and `slug`, the address it showed. Show the lines in plain Vietnamese and wait for the answer in the chat; only after they agree call again with `confirm: true` and that same `slug`, so the address made is the one they agreed to (if it was taken meanwhile the API refuses and nothing is made: ask again). Never send `confirm: true` in the first call. If the API says the person already has a community of that name, use `bdcu_select_club` instead. The new community is selected and not public yet; say so, then go on to Step 1. If the daily limit is reached, tell the person to try again tomorrow.

## Step 1. Read

Call `bdcu_get_current_club` (if it fails with `CLUB_NOT_SELECTED`, ask which community and call `bdcu_select_club`) and `bdcu_get_club_settings`. Read `issues`: they say what is missing or invalid. Do not ask again for what is already filled in.

## Step 2. Ask for what is missing

Ask in one message, at most five questions, each with a suggested answer where there is one:

1. What the community does and for whom, in a sentence or two. This becomes the description (see [profile.md](references/profile.md)).
2. Where it is active (the area).
3. How people reach it: email, phone, Zalo, Facebook, website. Never invent one; if the person has none, leave it empty.
4. The look: a colour set from `allowed.spacePresets` and a font from `allowed.fonts`. Offer two or three that fit what the community does; the colours come only from the colour set.
5. The logo: an image of the community from `bdcu_list_images`. The cover from `bdcu_list_images` or `bdcu_search_stock_images`. You cannot upload a file; if the person has no image, they upload one in the Portal (`adminUrl`).

If the person says to go ahead without questions, fill what you can from what they told you, say your assumptions, and leave the rest empty.

## Step 3. Save

Call `bdcu_save_club_settings` with only the fields to change. Read `issues` in the result: fix every `error`, and in the same turn every `warn` you can; tell the person about any that remain and why. Then follow `next`.

## Step 4. Confirmation

These need the person's agreement: a new name, a new short code, a new community type or fields. The API answers `CONFIRMATION_REQUIRED` with `lines` describing what will happen. Show those lines to the person in plain Vietnamese and wait for their answer in the chat. Only after they agree, call again with `confirm: true`. Never send `confirm: true` in the first call, even if the person already said "change it": the lines are what they confirm. Everything else (description, contact, links, pictures, colour set, font) is changed without asking, and the person can change it back.

## Spaces

Every post, event, form and product belongs to a space. To see them, make one, change who opens it, change its address or archive it, and to make, rename, order or re-address the post categories of a posts space, follow [spaces.md](references/spaces.md) with `bdcu_list_spaces` and `bdcu_save_space`; the same confirmation rule applies.

## Hiding the community from listings

There is no setting that lists or unlists the community, here or in the Portal, so never promise one and never send a `visibility` field. If the person wants outsiders not to see content, that is decided per space by who opens it (`access`, see [spaces.md](references/spaces.md)): offer to set the spaces they name to members only, which asks for their agreement first.

## What stays in the Portal

The address of the community, the features that are on, the own domain, the payment account, the API keys and everything about ownership are not changed here (see [stays-in-portal.md](references/stays-in-portal.md)). Say so and send `adminUrl`.

## Rules that do not bend

- No invented contact, link, address or name; never choose the address of a new community.
- Never send `confirm: true` before the person agreed.
- Never ask for what `bdcu_get_club_settings` already returns.
- Only the owner and the deputy change settings; if the API refuses with a role error, tell the person to ask them.
