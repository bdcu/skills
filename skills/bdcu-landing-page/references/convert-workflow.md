# Converting a page made elsewhere

The person made the page in Stitch, Claude Design, Canva, a theme, or someone sent them a deployed link, and wants it on their BDCU website looking the same. The import reads HTML and CSS and builds the page from them. It does not run scripts. What it cannot carry, it reports in `report.dropped`, and every item of that list is yours to tell the person.

## Rule: never say "done" before you have compared

A conversion is finished only when you have done both:

1. **Listed what did not come across.** Go through `report.dropped`, `report.forms`, `report.stored` and `issues` from the import and compare them with what the source has: scripts (countdowns, sliders, tabs, modals, scroll effects), CSS animations, video, iframes (maps, embeds), forms, inline SVG, web fonts. Every one of those in the source is either carried over (say how) or lost (say so). Say each in one short line, in Vietnamese, in the person's words.
2. **Sent the preview and asked the person to compare** with the original at phone width and at full width, before they publish.

Never write "100%", "nguyên xi", "giống hệt" or "không mất gì" about a conversion. Say what is the same and what is not.

## By input

| The person gives you | Do this |
|---|---|
| HTML (pasted, a file, an export from Stitch or Claude Design) | Check it for pictures inside the HTML (`data:` images, inline SVG): the import stores them under the community's own files by itself. Import with `landing: true` and read the report. |
| A zip or a folder of HTML, CSS and images | Combine into one HTML document: put CSS in `<style>`, keep images as links or embed them as `data:` (the import stores them). One page per import. |
| A link to a deployed page | Get its HTML after scripts ran. If the skill has `scripts/flatten.mjs`: `node scripts/flatten.mjs <url> > page.html` (needs playwright and a Chromium on the person's machine). Otherwise ask the person to open the page, wait until it is drawn, and copy the `<html>` element from the browser's developer tools (Elements, Copy outerHTML) into a file. Do not paste the view-source of a page drawn by script (React, Next, Vue, Tailwind CDN): it is nearly empty. |
| A picture or screenshot (Canva, a mock-up) | There is no code to convert. Rebuild it as HTML from the picture: layout, colours, type, real text; ask for the text you cannot read. Say it is rebuilt, not converted. |
| A theme with posts and events | Convert the static page. Lists of posts and events are not copied: use the ready-made blocks (`bdcu_list_blocks`, `dyn-events-grid`) so they show real data. |

## Landing or part of the site

A page made for one campaign is a landing page: import with `landing: true`, so the site's header, footer and tokens do not touch it and the page keeps its own colours, fonts and widths. A page that should look like the rest of the website (an About page) is imported without `landing`.

## What is lost, and what to offer

| In the source | After the import | Offer |
|---|---|---|
| `<script>` (countdown, slider, tabs, modal) | Not run | Countdown: the time-based text (`data-sb-countdown` with `data-sb-countdown-unit`); accordion: `<details>`; the rest: a static version |
| `@keyframes`, `animation` | Dropped | `data-sb-motion` (fade, slide up and the others in the guide) |
| Scroll effects (reveal on scroll) | Dropped | `data-sb-motion` |
| Video, iframe (map, embed) | Dropped unless a link to a video | A link button to it, or a picture |
| `<form>` | A form widget, not attached | Attach a BDCU form (see "Forms on the page" in the skill) |
| Inline SVG with `currentColor`, an SVG sprite (`<use>`) | A picture file, colour may differ; a sprite stays | Say so; use an icon (`data-sb-icon`) instead |
| Web font not loaded | The website's font | Say which font was replaced |

## Fix, then import again

If something important was dropped and can be rewritten inside what the guide supports, rewrite the HTML and import again with `replace: true` and the latest `revision`. Do it once or twice; do not loop. If the page still differs, tell the person exactly where and let them decide.
