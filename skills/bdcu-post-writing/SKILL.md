---
name: bdcu-post-writing
description: >-
  Write, edit, schedule and publish a post for a BDCU community: an event recap, a how-to, an
  announcement or any article. Covers gathering real facts, choosing the category and the stock
  pictures, saving with bdcu_save_post, fixing the structure review, and publishing only after the person
  agrees. Use when the user wants a post or article written, a post changed, or a post published,
  scheduled or taken down.
license: Apache-2.0
metadata:
  author: bdcu
  version: "0.1.9"
  short-description: "Write, edit, schedule and publish a BDCU post: recap, how-to or announcement. Real facts, category, stock pictures, structure review; publishes only after the person agrees."
---

# Writing a post

Apply `bdcu-common-rules` and `bdcu-vietnamese-writing` to everything below. The post and your replies to the person are written in Vietnamese, with the wording rules (no "vé", "suất", "đơn") applied to both.

## Step 1. Prepare

Call `bdcu_get_current_club` (if it fails with `CLUB_NOT_SELECTED`, ask which community and call `bdcu_select_club`), `bdcu_get_club_context`, `bdcu_get_playbook` with kind `post`, and `bdcu_list_posts`. `bdcu_list_posts` also returns the categories (a child has a larger depth than its parent; each has the `spaceId` of its posts space), the posts spaces and the authors: choose only from these lists. Look at the existing posts so you do not repeat one.

## Step 2. Brief

You need the topic, who reads it and what they get from it, the real facts (figures, names, dates, quotes) and the action the reader should take at the end, with its link. Ask for what is missing in one message. If the person gives no figures, write without figures; never invent them.

## Step 3. Choose the parts

- **Category:** the closest one from `bdcu_list_posts` whose `spaceId` is the space of the post; the main category goes first in `categoryIds`. If none fits, or the person names one that does not exist, leave it empty and say so; offer to make it in that space (`bdcu_save_space` with `categories`, see `bdcu-club-setup`) once the person agrees, or to pick an existing one. Never invent an id, and do not make a category on the side while writing the post.
- **Space:** only when the person says who may read the post; its access decides that. Otherwise leave it out.
- **Pictures:** `bdcu_search_stock_images` with an English query about the topic; the cover goes in `coverUrl`, pictures in the body go on their own line as `![Vietnamese alt](https://...)`. Pictures on lines that follow each other (2 to 12) become a gallery. A video link (YouTube or Vimeo) goes on its own line, only if the person gave it. These are Pexels stock photos: tell the person they are temporary and to replace them with their own in the Portal.

## Step 4. Write and save

Write the structure of the playbook, then call `bdcu_save_post` without `postId` (title and markdown are required). Read `issues` in the result: fix every `error` and, in the same turn, every `warn` you can (for example a missing excerpt, cover, category or alt); tell the person about any that remain and why.

## Step 5. Hand over, and publish only with the person's agreement

Send a short summary (title, main points, category) and the `adminUrl`, then ask whether to publish. To publish, call `bdcu_save_post` with the `postId` and `status: "published"`; add `publishedAt` (ISO 8601 with a time zone, for example `+07:00`) in the future to schedule it. The same goes for taking a post down (`status: "draft"`), editing a post that is already published, and changing the address (`slug`) of a published post.

For these the API answers `CONFIRMATION_REQUIRED` with `lines` describing what will happen. Show those lines to the person in plain Vietnamese and wait for their answer in the chat. Only after they agree, call again with `confirm: true`. Never send `confirm: true` in the first call, even if the person already said "publish it": the lines are what they confirm. Editing a draft needs no confirmation.

After publishing, send `publicUrl`. If the post is scheduled, say when it appears.
