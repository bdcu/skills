# Spaces

A space is a named area of the community that holds one kind of content: posts, events, albums, discussions, or a product kind (courses, coach 1:1, digital products). Every post, event, form and product belongs to a space, and the space decides who can see it.

## Read before you write

Call `bdcu_list_spaces` first (filter by `kind`). Reuse a space that already fits: two spaces of the same kind for the same audience only confuse members. Never guess a `spaceId`: take it from `bdcu_list_spaces`. A change to a space that exists always carries its id in the field `spaceId` (not `id`): without `spaceId`, `bdcu_save_space` makes a new space. Send only the fields that change, for example `{"spaceId": "<id>", "slug": "tin-moi"}`. When the person says "put it in the news space", match by name; if two match or none does, ask.

## Who opens a space (`access`)

- `PUBLIC`: anyone, including visitors who are not signed in.
- `MEMBERS`: only members of the community. This is the default for a new space, so nothing becomes public by accident.
- `RESTRICTED`: only the members of the tiers or tags the person names (`allowedTierIds`, `allowedTagIds`). The platform may not have opened this level yet; if the API refuses, say so and offer `MEMBERS`. Never invent a tier or tag id.

Changing `access` moves what is already published in the space with it. The API answers `CONFIRMATION_REQUIRED` with `lines` that say how many items follow. Show the lines in plain Vietnamese, wait for the answer in the chat, and only then send `confirm: true`. Never send `confirm: true` in the first call.

## Making a space

Ask in one message for the kind, the name and who should open it, with a suggested answer for each. A name is short (at most 40 characters) and says what is inside ("Tin tức", "Sự kiện nội bộ"), not how it is built. Let the system derive the address from the name; do not choose one.

A space of a kind that sells (`COURSES`, `COACHING`, `DIGITAL`) turns that feature on for the community, which needs a payment account. The API asks the person to confirm and refuses with `INVALID_INPUT` when there is no account: tell them to connect one in the Portal (Tài chính), then try again. You never connect the account.

## The address of a space

Leave the address of a new space to the system. To change the address of a space that exists, send `slug` (lowercase letters, digits, hyphens) only when the person asks for it: every link to the space already shared stops working, so the API answers `CONFIRMATION_REQUIRED` with a line saying so. Show it, wait for the person's answer, then call again with `confirm: true`. If the API says the address is taken, ask for another one.

## Post categories of a posts space

A posts space has its own categories, two levels: a category and the subcategories under it. `bdcu_list_spaces` returns them for each posts space (`categories`: id, name, slug, postCount, children). A post takes only the categories of its own space.

To change them, call `bdcu_save_space` with the `spaceId` and `categories`, the wanted tree in order:

```json
{"spaceId": "<id>", "categories": [
  {"name": "Dinh dưỡng", "children": [{"name": "Trước giải"}, {"name": "Sau giải"}]},
  {"id": "<id of an existing one>", "name": "Tập luyện"}
]}
```

- An item without `id` makes a new category, under the one it is listed under. Leave its `slug` out; the system makes it from the name.
- An item with `id` (from `bdcu_list_spaces`) keeps that category: a different `name` renames it (its address stays), a `slug` changes its address.
- Nothing you leave out is deleted or moved. A level (the top level, or the subcategories of one category) takes the order of your list only when the list holds every category of that level; otherwise its order stays and new items go to its end.
- So to rename or change the address of one category, send only that item (with its `id`, and under its parent if it is a subcategory). To reorder a level, send every category of it, existing ones with their `id`. Never add categories of your own, and do not resend an existing category without its `id`: the API refuses a second category of the same name at one place.
- Making, renaming and ordering need no agreement. A new address of an existing category does: its old links stop working, and the API answers `CONFIRMATION_REQUIRED` with one line per changed address. Show the lines and wait.
- Deleting a category and moving one under another parent are done in the Portal; the API refuses a move. Say so.

## Archiving

Archiving hides the space from the members menu and keeps everything in it. It asks for confirmation. Bringing a space back (`archived: false`) does not.

## What stays in the Portal

Deleting a space (the Portal shows what the deletion takes along first), moving a space to another group, the order of spaces, the kind of an existing space, deleting a category and moving a category under another parent. Say so, and do not look for a way around it.

## After the save

Tell the person in one or two lines what was made or changed and who can open it now. If they were making the space to put something in it, go on and pass its id as `spaceId` to `bdcu_save_post`, `bdcu_save_event` or `bdcu_save_product`.
