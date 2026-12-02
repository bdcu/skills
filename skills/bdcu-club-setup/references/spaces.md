# Spaces

A space is a named area of the community that holds one kind of content: posts, events, albums, discussions, or a product kind (courses, coach 1:1, digital products). Every post, event, form and product belongs to a space, and the space decides who can see it.

## Read before you write

Call `bdcu_list_spaces` first (filter by `kind`). Reuse a space that already fits: two spaces of the same kind for the same audience only confuse members. Never guess a `spaceId`: take it from `bdcu_list_spaces`. When the person says "put it in the news space", match by name; if two match or none does, ask.

## Who opens a space (`access`)

- `PUBLIC`: anyone, including visitors who are not signed in.
- `MEMBERS`: only members of the community. This is the default for a new space, so nothing becomes public by accident.
- `RESTRICTED`: only the members of the tiers or tags the person names (`allowedTierIds`, `allowedTagIds`). The platform may not have opened this level yet; if the API refuses, say so and offer `MEMBERS`. Never invent a tier or tag id.

Changing `access` moves what is already published in the space with it. The API answers `CONFIRMATION_REQUIRED` with `lines` that say how many items follow. Show the lines in plain Vietnamese, wait for the answer in the chat, and only then send `confirm: true`. Never send `confirm: true` in the first call.

## Making a space

Ask in one message for the kind, the name and who should open it, with a suggested answer for each. A name is short (at most 40 characters) and says what is inside ("Tin tức", "Sự kiện nội bộ"), not how it is built. Let the system derive the address from the name; do not choose one.

A space of a kind that sells (`COURSES`, `COACHING`, `DIGITAL`) turns that feature on for the community, which needs a payment account. The API asks the person to confirm and refuses with `INVALID_INPUT` when there is no account: tell them to connect one in the Portal (Tài chính), then try again. You never connect the account.

## Archiving

Archiving hides the space from the members menu and keeps everything in it. It asks for confirmation. Bringing a space back (`archived: false`) does not.

## What stays in the Portal

Deleting a space (the Portal shows what the deletion takes along first), moving a space to another group, the order of spaces, the address of an existing space and the kind of an existing space. Say so, and do not look for a way around it.

## After the save

Tell the person in one or two lines what was made or changed and who can open it now. If they were making the space to put something in it, go on and pass its id as `spaceId` to `bdcu_save_post`, `bdcu_save_event` or `bdcu_save_product`.
