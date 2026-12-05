---
name: bdcu-membership
description: >-
  Set up the membership tiers of a BDCU community: read the tiers it has, make a tier with its price,
  terms of purchase and benefits, change one, open it for sale or archive it. Reads the tiers first,
  asks the person for the price and the benefits, never invents a price, and asks the person to agree
  before a tier goes on sale or a change reaches members. Use when the user wants to create or change a
  membership tier, its price, its discounts for longer terms or its benefits. Also use when the user
  asks to give a tier to a member, upgrade, downgrade or take it back, or delete a tier: that is done
  in the Portal, and the skill says where.
license: Apache-2.0
metadata:
  author: bdcu
  version: "0.1.9"
  short-description: "Set up BDCU membership tiers: price, terms and benefits, put on sale or archive. Never invents a price and asks before a tier goes on sale. Use to create or change a tier."
---

# Membership tiers

Apply `bdcu-common-rules` and `bdcu-vietnamese-writing` to everything below. Tier names, descriptions and benefit texts are written in Vietnamese for the members, with the wording rules (no "vé", "suất", "đơn") applied.

A tier is configuration: a name, a monthly price, the terms of purchase and the benefits. Signing in is already joining the community; a tier is an extra layer the community sets up. Only the owner and the deputy read and change tiers.

## Step 0. Is it a tier's configuration?

Only the configuration of a tier is done here. If the person wants to give a tier to a member, upgrade, downgrade or take a tier back, delete a tier, change the order of tiers or the grace days, do not call `bdcu_list_tiers` or guess a menu: call `bdcu_get_playbook` with kind `portal`, then answer as it says (one sentence why, two or three steps, the link built from `club.url` in `bdcu_get_club_context`). The page for a member's tier is the member, not the list of tiers.

## Step 1. Read

Call `bdcu_get_current_club` (if it fails with `CLUB_NOT_SELECTED`, ask which community and call `bdcu_select_club`) and `bdcu_list_tiers`. Read what exists before proposing anything: the names, the prices, `memberCount`, the limits (`limits.maxPaidTiers`, `limits.maxGrantTiers`) and `benefitCatalog`. Reuse or change a tier that fits; do not make a second tier for the same people.

## Step 2. Ask, never invent

Follow [tier-structure.md](references/tier-structure.md). Ask in one message, at most five questions, each with a suggested answer where there is one: who the tier is for, the price per month, whether longer terms get a discount, what members get, and whether to open it for sale now. **The price is never yours to choose, even when the person says to decide.** Offer two or three options with the reason, and let the person pick one. A tier at 0 is granted by hand and not sold.

## Step 3. Save

Call `bdcu_save_tier` with only the fields to change. Use exactly these field names: a 10% discount for three months is `discountBps: 1000` (never a percent field), and the text of a custom benefit sits inside `config`:

```json
{ "name": "Hội viên Bạc", "monthlyPriceVnd": 100000,
  "terms": [{ "months": 1, "enabled": true, "discountBps": 0 }, { "months": 3, "enabled": true, "discountBps": 1000 }],
  "benefits": [{ "key": "custom", "config": { "text": "Áo thành viên" } }] }
```

A new tier needs `name` and `monthlyPriceVnd` and starts off sale. `terms` and `benefits` are the whole list wanted: read `bdcu_list_tiers` and send back every benefit that stays, or the others are dropped. Never invent a benefit the community does not deliver; a benefit is a promise to members.

## Step 4. Confirmation

The API answers `CONFIRMATION_REQUIRED` with `lines` for: opening a tier for sale, stopping the sale, archiving, a change of price or terms of a tier that is on sale or has holders, and a change of benefits of a tier that has holders. Show the lines in plain Vietnamese, say how many people are affected, and wait for the answer in the chat. Only after they agree call again with `confirm: true`. Never send `confirm: true` in the first call, even if the person already said "open it": the lines are what they confirm.

A change of price applies to the next purchase only; people who hold the tier keep their price until the term ends. Say so. A change of benefits reaches holders at once; say so too.

## What stays in the Portal

Giving a tier to a member, upgrading or taking it back, deleting a tier, the order of tiers and the grace days are done in the Portal. Call `bdcu_get_playbook` with kind `portal` for the menu and the link; do not look for a way around it.

## Rules that do not bend

- Never invent a price, a discount or a benefit.
- Never send `confirm: true` before the person agreed.
- Never claim a tier is on sale before the call that opened it succeeded.
- A new tier is not on sale: say so at the end and offer to open it.
