# Writing a landing page in HTML for BDCU

Process: design the page in HTML and CSS (use a frontend or design skill if you have one), show the person the HTML in the chat, revise until they agree, then send exactly that HTML to `bdcu_import_html_page`. BDCU turns it into elements of the website builder; the person can then keep editing it in the Portal like any other page. The copy on the page is Vietnamese.

## Required frame

```html
<!doctype html>
<html><head><style>
/* paste previewCss here, then your own CSS */
</style></head>
<body><div data-sb-root>
  <section class="hero">
    <div data-sb-container>
      <h1>Headline</h1>
      <p>Description</p>
      <a data-sb-button href="/e/event-slug">Register</a>
    </div>
  </section>
</div></body></html>
```

- Each part of the page is a top-level `<section>` holding one `<div data-sb-container>` (the centred frame with margins).
- Do not write a header, a menu or a footer: the website already has a shared header and footer and adds them to the page.
- Always paste `previewCss` at the start of `<style>`, so the preview has the website's real colours, fonts and spacing.

## Elements that are converted

| HTML | In the builder |
|---|---|
| `h1` to `h6` | Heading. One h1 per page |
| `p`, `span`, `small`; `strong`, `em`, `a`, `br` inside them | Text, keeping bold, italic and links |
| `a data-sb-button`, `button`, `a` with class btn or button | Button |
| any other `a` | Link |
| `img` (https src) | Image, keeping alt |
| (page drawn by script: React, Next, Vue, Tailwind CDN) | The import reads HTML as written, so get the page after the scripts ran. With `scripts/flatten.mjs` (only in the plain skills zip, needs playwright) run `node scripts/flatten.mjs <url or file> > page.html` first: it keeps the DOM after the scripts ran and lets the browser decide which CSS rule reaches each element at desktop, tablet and phone widths, so the import reads plain declarations; it drops scripts and the app root wrapper. (`snapshot.mjs` is the older form: one folded `<style>`, no decisions made.) Import page.html |
| `img` or CSS `url()` with a `data:` picture, an inline `<svg>` | Taken out first and stored under the community's own files (`bdcu_import_html_page` does it), then an Image. Up to 24 files per page, 5 MB each. An SVG that uses `<use>` (a sprite) or `currentColor` is reported: as a file it no longer takes the text colour |
| `ul`, `ol`, `li` | List, ListItem |
| `hr`, `blockquote` | Divider, Blockquote |
| `div`, `article`, `aside`, `figure`... | Box (the tag is kept) |
| `<div data-bdcu-block="dyn-events-grid"></div>` at section level | A ready-made BDCU block, for example the list of real events; get block ids from `bdcu_list_blocks` |

A `<form>` becomes the BDCU form widget (the real form, drawn in the theme); its fields only tell which form to attach (see "Forms on the page" in the skill).

Not converted: svg (unless it carries `data-sb-icon`, see below), video, iframe, canvas, script, and an input, select or textarea outside a form. For a picture use an `img`; for a small symbol use `data-sb-icon`.

## Motion and icons

These are data attributes, not CSS. They reach what the website builder already has.

**Motion** (how an element arrives on the page): `data-sb-motion="<preset>"` on an element. The presets:

<!-- generated:motion-presets -->
- `none`
- `fade`
- `fade-up`
- `fade-down`
- `fade-left`
- `fade-right`
- `scale-in`
- `blur-in`
- `clip-up`
- `parallax` (follows the scroll position)
- `scale-scroll` (follows the scroll position)
- `reveal-scroll` (follows the scroll position)
- `progress` (follows the scroll position)
<!-- /generated -->

- Options, all whole milliseconds: `data-sb-motion-duration` (100 to 3000), `data-sb-motion-delay` (0 to 3000), `data-sb-motion-stagger` (0 to 500). `data-sb-motion-once="false"` plays it again each time the element enters the screen.
- `data-sb-motion-stagger` goes on a container: the container does not move itself, its children arrive one after another, each later than the one before by that many milliseconds. Example: `<div class="cards" data-sb-motion="fade-up" data-sb-motion-stagger="80">` with three cards inside.
- Use motion on headings, cards and images, not on every element: the content stays hidden until the page script runs. `progress` is only for a thin fixed bar at the top of the page.
- It works on a `<section>`, on the `data-sb-container` inside it, and on ordinary elements that become a node (headings, text, images, buttons, boxes). It is not applied to an element inside a line of text, to `br`, to `picture` or to a `data-bdcu-block` element: that is reported.
- An invalid value drops the whole motion of that element and says why in `report.dropped`.
- The preview in the chat is static: motion plays only on the real page. Tell the person this whenever you use motion.

**Icons**: `data-sb-icon="<name>"` on an empty element, for example `<span data-sb-icon="star"></span>` (an empty `span`, `i`, `em`, `b` or `div`). An `svg` that carries the attribute also becomes the icon. An element that has text or children, or is another tag (`p`, `a`, `button`, `li`, `img`, `section`...), keeps its content and the icon is not applied; that is reported. The icon takes the colour and size of its text (set `color` and `font-size` on it). The names:

<!-- generated:icon-names -->
`arrow-right`, `arrow-up-right`, `calendar`, `map-pin`, `clock`, `users`, `trophy`, `medal`, `heart`, `star`, `check`, `phone`, `mail`, `globe`, `facebook`, `instagram`, `youtube`, `menu`, `chevron-right`, `chevron-down`, `play`, `image`, `gift`, `ticket-percent`, `bike`, `footprints`, `mountain`, `waves`, `timer`, `flag`, `quote`, `chevron-left`, `chevron-up`, `arrow-left`, `arrow-down`, `arrow-up`, `plus`, `minus`, `x`, `info`, `shield-check`, `zap`, `sparkles`, `target`, `lightbulb`, `rocket`, `message-circle`, `send`, `share-2`, `download`, `upload`, `search`, `filter`, `bookmark`, `tag`, `award`, `crown`, `flame`, `leaf`, `sun`, `moon`, `camera`, `video`, `music`, `mic`, `headphones`, `coffee`, `utensils`, `shopping-bag`, `credit-card`, `wallet`, `building`, `handshake`, `graduation-cap`, `dumbbell`, `activity`, `heart-pulse`, `route`, `map`, `compass`, `navigation`, `user`, `user-plus`, `bell`, `link`, `external-link`, `twitter`, `linkedin`, `github`, `clipboard-list`, `file-text`, `newspaper`, `layers`, `grid`, `layout-grid`, `circle-check`, `badge-check`, `infinity`, `rotate-cw`, `lock`, `sliders`, `images`, `repeat`, `calendar-range`, `eye`, `user-round`
<!-- /generated -->

An icon cannot sit inside a line of text, a button label or a heading: it is dropped and reported. Put it in its own empty element beside the text, for example in a `div` row that holds the icon and the text. An unknown name is dropped and reported.

## Links

- `href="https://..."`, `mailto:`, `tel:`, `#anchor`, `/path` (a page of the website, or `/e/<event>`).
- Button to join the community: `data-action="join"`; to log in: `data-action="login"`.

## CSS

- Any selector (class, tag, nested). The states `:hover`, `:focus-visible` and `:active` are kept. Do not use `::before` or `::after`.
- Small screens: only `@media (max-width: 991px)` (tablet) and `@media (max-width: 479px)` (mobile). Write desktop first. Do not use min-width, @keyframes, @font-face or @import.
- Use the website's tokens instead of fixed colours: `var(--sb-color-primary)`, `var(--sb-color-text)`, `var(--sb-font-heading)`, `var(--sb-radius-button)`... (the list is in tokens). Your own CSS variables (`--x`) are replaced by their value.
- Properties the builder does not have are dropped and listed in `report.dropped` of the result. Read the report: if something important was dropped, fix the HTML and import again.

## Images

Use `bdcu_list_images` (the community's own images) or `bdcu_search_stock_images`. Every image needs Vietnamese alt text.

## Landing page for one campaign

When the HTML is a designed page that must look exactly as written (a campaign, a launch, a challenge), send `landing` with `bdcu_import_html_page`. The page then:

- is made without the shared header and footer, so nothing of the website's chrome sits around it: write your own `<nav>` first and `<footer>` last in the HTML and they are kept (an ordinary page drops them);
- keeps its own tokens and breakpoint widths on the page, so changing the website's theme later cannot break it, and the website's theme is never changed by the import.

Call `bdcu_get_html_guide` with `landing: true` first, so `previewCss` matches what the import makes: a section has no padding unless your CSS gives it, and nothing of the website's theme sits between your CSS and the page.

Fill `landing` from the page's own CSS, not from guesses:

- `theme.colors` (`background`, `text`, `primary`, `on-primary`...), `theme.fonts` (`heading`, `body`, a font stack from the website's font list), `theme.spacing` (`container` for the content width, `gutter` for the side margin).
- `breakpoints.tablet` and `breakpoints.mobile`: the `max-width` values of the page's media queries, mobile narrower than tablet. A query at another width is put on the nearer breakpoint.

Leave `landing` out for an ordinary page of the website: it should follow the website's theme, header and footer.

## Things that follow the clock or the scroll

Attributes, not scripts: the page script of the website runs them, and the editor draws the same as the visitor sees.

- `data-sb-show-from="2026-12-02T12:00:00+07:00"` and `data-sb-show-until="..."` on a `div` (or other box): shows it only between the two moments, a date and time with its offset. Use two boxes, one with `until` and one with `from` at the same moment, for a price that changes when a sale ends. The page is drawn right for the moment it is requested and keeps itself right while it stays open.
- `data-sb-countdown="2026-12-02T12:00:00+07:00"` with `data-sb-countdown-unit="d|h|m|s"` on a text element (`b`, `span`, `p`): its text counts down to that moment, days as they are and hours, minutes and seconds with two digits. Put the four numbers in four elements. Write a start value in the text; it is replaced.
- `data-sb-show-after-scroll="600"` on a `div`: the element (give it `position: fixed` in your CSS) slides in from below once the visitor has scrolled past that many pixels. Do not write your own `transform` for it.

## Words marked with a background, and questions that open

- A word inside a line of text that your CSS gives a background (a gradient or a colour), or a `<mark>`, is kept as a highlighted word of that line: `<h1>Hello <em class="hl">world</em></h1>` with `.hl { background: linear-gradient(transparent 60%, #f5c400 60%) }`. The colour of the marker is the accent colour of the page; set it in `landing.theme.colors.accent`.
- A `div` that holds only `<details><summary>Question</summary>...answer...</details>` blocks becomes an accordion. The title is the text of the `summary`; style it with a `summary` rule. A `summary:after { content: "+" }` rule turns on the plus marker that becomes a cross when the item opens.
