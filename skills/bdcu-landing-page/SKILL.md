---
name: bdcu-landing-page
description: >-
  Create or rebuild a landing page, an event page or the home page of a BDCU community website. Covers
  the brief, the messaging, designing the page in HTML, scoring it against a rubric, previewing it in
  the chat, and importing it into the site builder as a draft. Use when the user wants a landing page,
  a page that gets people to register or join, a new home page, or a page rebuilt from HTML they
  designed, or wants a form (sign-up, contact, question) placed on a page of the website. Drafts only; the person
  publishes.
license: Apache-2.0
metadata:
  author: bdcu
  version: "0.1.0"
  short-description: "Create or rebuild a BDCU landing, event or home page in HTML: brief, messaging, rubric, chat preview, import as a draft. Use for pages that get people to register or join. Drafts only."
---

# Landing page

Apply `bdcu-common-rules` and `bdcu-vietnamese-writing` to everything below. The page copy and your replies to the person are written in Vietnamese, with the wording rules (no "vé", "suất", "đơn") applied to both.

There are two ways to make a page:

- **A new page with its own design** (a landing page): design it in HTML and CSS, show the person the HTML in the chat, then import it. Follow steps 1 to 8.
- **A page made elsewhere** (Stitch, Claude Design, Canva, a theme, a deployed link, a picture): convert it, following [the conversion workflow](references/convert-workflow.md) together with steps 1, 6, 7 and 8. You are not finished when the import succeeds: you are finished when you have told the person, item by item, what did not come across (`report.dropped`, `report.forms`, `issues`) and asked them to compare the preview with the original. Never call a conversion "100%" or "nguyên xi".
- **A quick page from ready-made blocks, or a change to an existing page:** use `bdcu_draft_page` and `bdcu_edit_page`. Follow "Quick build from blocks" at the end.

## Step 1. Prepare

Call `bdcu_get_current_club`, `bdcu_get_club_context`, `bdcu_get_playbook` (kind `event-landing` for an event, `club-home` for the home page) and `bdcu_get_html_guide`. For an event that already exists, get its details with `bdcu_list_events` and `bdcu_get_event`.

## Step 2. Brief

You need all six; ask for what is missing in one message:

1. The main action and its link (event: `/e/<event address>`; joining: `data-action="join"`).
2. Who the reader is and what they worry about or want.
3. The main promise: what the reader gets after taking part.
4. Real proof: figures, photos, partners, testimonials.
5. Practical details: time, place, cost (only if the person gives it), who it suits.
6. A real deadline or limit (registration deadline, number of places).

## Step 3. Messaging first, design second

Write this down before building:

- 3 headline options in 3 directions (the result the reader gets, the feeling, a concrete detail); pick one and say why.
- One supporting sentence that explains the headline.
- 3 benefits, each with proof or a concrete detail.
- The reader's doubts and the answers (they become the FAQ or the practical facts).
- The wording of the main and the secondary button.

Send the person this messaging summary to confirm quickly, unless they already said to go ahead.

## Step 4. Structure

Follow the playbook. Each section does one job: top of page (promise and main button), benefits, details or programme, proof, FAQ, closing call to action. Drop any section without real data.

## Step 5. Design in HTML

- If you have a frontend or design skill, use it for this step.
- Follow the frame in `bdcu_get_html_guide`: paste `previewCss`, make each section a `<section>` holding a `<div data-sb-container>`, no header and no footer.
- Use the theme tokens listed by `bdcu_get_html_guide`, through CSS `var()`, so the page fits the website. Use one spacing rhythm (for example 8, 16, 24, 48, 96px) and a clearly descending type scale.
- Images: `bdcu_list_images` first, `bdcu_search_stock_images` if there are none; the images must match the topic and have alt text.
- Write the desktop CSS first, then add `@media (max-width: 991px)` and `(max-width: 479px)` for tablet and phone.
- Design inside what the guide says converts, from the start. Do not tell the person about a limit unless it changes what they asked for; then say what you did instead.
- Use motion (`data-sb-motion`) and icons (`data-sb-icon`) as the guide describes, with restraint: headings, cards and images, not every element. The chat preview is static, so say that motion shows only on the real page.

## Step 6. Score yourself

Score against the [rubric](references/rubric.md) and fix the page until every criterion reaches 4.

## Step 7. Preview in the chat

Show the HTML page to the person (an artifact or your own preview pane) with 2 or 3 lines of summary. Revise on their feedback until they agree.

## Step 8. Put it on the website

Call `bdcu_import_html_page` with exactly the approved HTML (`landing: true` for a page made for one campaign or brought from elsewhere). Read `report.dropped` and `issues`: if something important was dropped or a problem remains, fix the HTML and import again (`replace: true` with the revision). Follow `next`: send `previewUrl`, then `publishUrl` when the person is happy. If `report.motions` is above 0, tell the person which parts move and that the preview does not play motion (it shows only on the real page).

## Forms on the page

A page that collects something (a sign-up, a contact message, a question) uses a BDCU form. The website draws the real form in the theme and sends the answers to that form; you never build fields yourself.

1. In HTML, write a plain `<form>` with the fields you want and one button: `bdcu_import_html_page` turns it into the form widget, not attached yet, and `report.forms` lists each form's fields and button text. With blocks, a form block already holds the widget (`widget1.submitLabel` is its button text).
2. Call `bdcu_list_forms` and pick a published form whose questions fit those fields.
3. If none fits, propose one and create it with `bdcu_save_form` (skill `bdcu-form-writing`: who may fill it, then the person's agreement before it goes online with `status: "published"`). A draft form shows nothing on the website.
4. Attach it to the widget with `bdcu_edit_page`: `{ "op": "setProp", "nodeId": "<widget id from bdcu_get_site>", "name": "ref", "value": "<formId>" }`. Optional: `"name": "submitLabel"` (button text), `"name": "layout"` with `"1"` or `"2"` (columns), `"name": "showTitle"` with `true`.
5. Tell the person when the form will show as a button leading to its own page instead of in the page: it has several steps, a charge, a file upload, conditions, an "Other" choice, pictures or two-column questions. A form for signed-in people asks a guest to sign in when they press Send, keeping what they typed.

## Quick build from blocks

Use this to make a simple page from ready-made blocks, or to change an existing page.

1. Call `bdcu_get_current_club`. If it fails with `CLUB_NOT_SELECTED`, ask the person which community to work in (from the list) and call `bdcu_select_club`.
2. Call `bdcu_get_club_context` for the name, community type, upcoming events, pages and colours of the website. Use only real data from it.
3. Call `bdcu_get_playbook` for the kind of page before writing.
4. Make an outline: the goal of the page (what the reader should do), the reader, and the blocks in order. If the goal is missing, ask; decide everything else by the playbook without asking about every detail.
5. Call `bdcu_list_blocks` with the chosen block ids to learn their content slots. Pick images with `bdcu_list_images` first, then `bdcu_search_stock_images`.
6. Create the page with one `bdcu_draft_page` call: every block comes with full content, buttons (text and link) and images (url and alt). Do not create an empty page and fill it in step by step.
7. Read `issues` in the result and fix what remains with `bdcu_edit_page` in the same turn.
8. Follow `next.steps` in the result: send `previewUrl` with a short summary; when the person is happy, send `publishUrl` so they can press Publish.
