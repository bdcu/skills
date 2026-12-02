#!/usr/bin/env node
/**
 * Draws a page in a browser at three widths and writes it out as plain HTML where the browser has already decided which CSS
 * rule applies to which element: every element carries a class of its own (`sbn12`), and one rule per class lists, in the order a
 * browser applies them, the declarations that reach that element at that width. The import then reads declarations, never selectors:
 * `body.no-side .shell`, `:not()`, `:is()`, attribute selectors, `var()` and media queries are all settled here, by the browser.
 *
 *   node flatten.mjs <url or file> > page.html
 *
 * Needs `playwright` (or `@playwright/test`) and a Chromium. Nothing here is sent anywhere.
 */
import { pathToFileURL } from 'node:url';
import { snapshotInPage } from './snapshot.mjs';

/** The widths of the three breakpoints of a BDCU landing page: desktop, tablet (max 991), mobile (max 479). */
export const WIDTHS = [1280, 768, 375];
const TABLET_MAX = 991;
const MOBILE_MAX = 479;

/** Runs in the page: gives every element of the body a class of its own, in document order. */
function tagAll() {
  // The body is the first of them: its rules (background, font, line height) are the base of the whole page
  document.body.setAttribute('data-sbn', 'body');
  const all = Array.from(document.body.querySelectorAll('*'));
  all.forEach((el, i) => {
    el.setAttribute('data-sbn', String(i));
    el.classList.add('sbn' + i);
  });
  return all.length;
}

/**
 * Runs in the page, after tagAll: every `::before` and `::after` that draws something becomes a real `<span>` (first or last child of
 * its element) carrying the declarations the browser computed for it, since the builder has no pseudo-elements. Text content,
 * counters and `attr()` are already resolved in the computed `content`. Returns the declarations of each new span, keyed `p<i>b|a`.
 */
function materializePseudo() {
  const PROPS = [
    'display', 'position', 'top', 'right', 'bottom', 'left', 'width', 'height', 'min-width', 'min-height', 'max-width',
    'margin-top', 'margin-right', 'margin-bottom', 'margin-left', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
    'background-color', 'background-image', 'background-size', 'background-position', 'background-repeat',
    'border-top-width', 'border-right-width', 'border-bottom-width', 'border-left-width',
    'border-top-style', 'border-right-style', 'border-bottom-style', 'border-left-style',
    'border-top-color', 'border-right-color', 'border-bottom-color', 'border-left-color',
    'border-top-left-radius', 'border-top-right-radius', 'border-bottom-right-radius', 'border-bottom-left-radius',
    'color', 'font-size', 'font-weight', 'font-family', 'font-style', 'line-height', 'letter-spacing', 'text-transform', 'text-align',
    'text-decoration-line', 'opacity', 'transform', 'z-index', 'flex-grow', 'flex-shrink', 'flex-basis', 'align-self',
    'align-items', 'justify-content', 'justify-items', 'place-items', 'gap', 'overflow', 'box-shadow', 'white-space',
  ];
  const out = [];
  const hosts = Array.from(document.body.querySelectorAll('[data-sbn]'));
  const unquote = (content) => {
    const m = /^"([\s\S]*)"$/.exec(content) || /^'([\s\S]*)'$/.exec(content);
    return m ? m[1].replace(/\\(["'\\])/g, '$1').replace(/\\A\s?/g, '\n') : null;
  };
  // counter(name) / counters(name, sep): a browser keeps the expression in the computed content, so the number is counted here:
  // from the nearest ancestor (or earlier sibling) that resets the counter, add up every increment up to this element
  const amountOf = (value, name) => {
    const m = new RegExp('(?:^|\\s)' + name + '(?:\\s+(-?\\d+))?(?=\\s|$)').exec(value);
    return m ? (m[1] === undefined ? 1 : Number(m[1])) : null;
  };
  const counterValue = (host, name) => {
    let scope = null;
    for (let p = host; p && !scope; p = p.parentElement) {
      if (amountOf(getComputedStyle(p).counterReset === 'none' ? '' : getComputedStyle(p).counterReset, name) !== null) scope = p;
    }
    let total = scope ? amountOf(getComputedStyle(scope).counterReset, name) : 0;
    const walker = document.createTreeWalker(scope || document.body, NodeFilter.SHOW_ELEMENT);
    for (let n = walker.currentNode; n; n = walker.nextNode()) {
      const inc = getComputedStyle(n).counterIncrement;
      const by = inc === 'none' ? null : amountOf(inc, name);
      if (by !== null) total += by;
      if (n === host) break;
    }
    return total;
  };
  const resolveContent = (host, content) => {
    const plain = unquote(content);
    if (plain !== null) return plain;
    const parts = content.match(/"(?:[^"\\]|\\.)*"|counters?\([^)]*\)|[^\s"]+/g) || [];
    let out = '';
    for (const part of parts) {
      const q = unquote(part);
      const c = /^counters?\(\s*([\w-]+)/.exec(part);
      if (q !== null) out += q;
      else if (c) out += counterValue(host, c[1]);
      else return null;
    }
    return out;
  };
  hosts.forEach((host) => {
    const i = host.getAttribute('data-sbn');
    for (const [which, pseudo] of [['b', '::before'], ['a', '::after']]) {
      const cs = getComputedStyle(host, pseudo);
      const content = cs.content;
      if (!content || content === 'none' || content === 'normal') continue;
      if (cs.display === 'none' || cs.visibility === 'hidden') continue;
      // Images as content are not text: the picture is lost, the box stays
      const text = resolveContent(host, content);
      const probe = document.createElement('span');
      host.appendChild(probe);
      const base = getComputedStyle(probe);
      const key = 'p' + i + which;
      const decls = [];
      for (const name of PROPS) {
        const v = cs.getPropertyValue(name);
        if (v === '' || v === base.getPropertyValue(name)) continue;
        decls.push([name, v]);
      }
      probe.remove();
      // The offsets of a positioned box come back as used pixels even when only two sides were written: keep the top left pair
      if (cs.position === 'absolute' || cs.position === 'fixed') {
        for (let k = decls.length - 1; k >= 0; k -= 1) {
          const n = decls[k][0];
          if ((n === 'right' && decls.some((d) => d[0] === 'left')) || (n === 'bottom' && decls.some((d) => d[0] === 'top'))) decls.splice(k, 1);
        }
      }
      // A box with nothing drawn (no size, colour, border or text) is nothing: skip it
      if (!text && decls.length === 0) continue;
      const span = document.createElement('span');
      span.setAttribute('data-sbn', key);
      span.setAttribute('data-sb-pseudo', which === 'b' ? 'before' : 'after');
      span.classList.add('sbn' + key);
      if (text) span.textContent = text;
      if (which === 'b') host.insertBefore(span, host.firstChild);
      else host.appendChild(span);
      out.push({ index: key, decls });
    }
  });
  return out;
}

/** Runs in the page: the value of each `var(--x)` as the element sees it, so a declaration reads a plain value. */
function resolveVars(pairs) {
  return pairs.map(([index, text]) => {
    const el = document.querySelector(`[data-sbn="${index}"]`);
    if (!el) return text;
    const style = getComputedStyle(el);
    let out = text;
    for (let guard = 0; guard < 6 && /var\(/.test(out); guard += 1) {
      out = out.replace(/var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*(?:\([^()]*\)[^()]*)*))?\)/g, (whole, name, fallback) => {
        const v = style.getPropertyValue(name).trim();
        return v !== '' ? v : fallback !== undefined ? fallback.trim() : whole;
      });
    }
    return out;
  });
}

/** Runs in the page: which media conditions hold at this width. */
function evaluateMedia(texts) {
  return texts.map((t) => {
    try {
      return window.matchMedia(t).matches;
    } catch {
      return false;
    }
  });
}

/**
 * The declarations that reach each element at one width, in cascade order: [{ index, decls: [[name, value, important]] }].
 * `cdp` is a DevTools session of the page.
 */
async function declarationsAt(page, cdp, pseudo = []) {
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');
  const { root } = await cdp.send('DOM.getDocument', { depth: 0 });
  const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '[data-sbn]' });
  const raw = [];
  const mediaTexts = new Set();
  // nodeIds come in document order; the key of each is its own data-sbn (the body, the numbered elements, the pseudo spans)
  const keys = await page.evaluate(() => Array.from(document.querySelectorAll('[data-sbn]')).map((e) => e.getAttribute('data-sbn')));
  const keyOf = (i) => keys[i];
  for (let i = 0; i < nodeIds.length; i += 1) {
    let matched;
    try {
      matched = await cdp.send('CSS.getMatchedStylesForNode', { nodeId: nodeIds[i] });
    } catch {
      raw.push([]);
      continue;
    }
    const rules = (matched.matchedCSSRules ?? []).filter((m) => m.rule.origin === 'regular');
    for (const m of rules) for (const media of m.rule.media ?? []) if (media.source === 'mediaRule' || media.source === 'importRule') mediaTexts.add(media.text);
    raw.push(rules);
  }
  const mediaList = [...mediaTexts];
  const holds = new Map(mediaList.map((t, k) => [t, null]));
  const results = await page.evaluate(evaluateMedia, mediaList);
  mediaList.forEach((t, k) => holds.set(t, results[k]));

  const pairs = [];
  const perElement = raw.map((rules, at) => {
    const index = keyOf(at);
    const decls = [];
    for (const m of rules) {
      const medias = (m.rule.media ?? []).filter((media) => media.source === 'mediaRule' || media.source === 'importRule');
      if (medias.some((media) => !holds.get(media.text))) continue;
      for (const p of m.rule.style.cssProperties ?? []) {
        if (p.implicit || p.disabled || p.parsedOk === false || String(p.value).trim() === '') continue;
        decls.push({ name: p.name, value: p.value, important: !!p.important, index });
        if (/var\(/.test(p.value)) pairs.push([index, p.value]);
      }
    }
    return decls;
  });
  // var() settled by the browser
  const unique = [...new Map(pairs.map(([i, v]) => [`${i}\u0000${v}`, [i, v]])).values()];
  const resolved = unique.length ? await page.evaluate(resolveVars, unique) : [];
  const table = new Map(unique.map(([i, v], k) => [`${i}\u0000${v}`, resolved[k]]));
  const mine = new Map(pseudo.map((p) => [p.index, p.decls]));
  return perElement.map((decls, at) => ({
    index: keyOf(at),
    // A pseudo-element span has no rule of its own: what the browser computed for it stands in
    decls: mine.has(keyOf(at))
      ? mine.get(keyOf(at))
      : [
          ...decls.filter((d) => !d.important),
          ...decls.filter((d) => d.important),
        ].map((d) => [d.name, /var\(/.test(d.value) ? (table.get(`${keyOf(at)}\u0000${d.value}`) ?? d.value) : d.value]),
  }));
}

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

async function load(browser, url, width) {
  const context = await browser.newContext({ viewport: { width, height: 900 } });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => page.goto(url, { waitUntil: 'load' }));
  await page.waitForTimeout(1000);
  for (let y = 0; y < (await page.evaluate(() => document.documentElement.scrollHeight)); y += 500) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(60);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  return { context, page };
}

/** The page as HTML with the declarations the browser decided, for the three widths. */
export async function flatten(browser, url) {
  const sets = [];
  let html = '';
  for (const width of WIDTHS) {
    const { context, page } = await load(browser, url, width);
    try {
      await page.evaluate(tagAll);
      const pseudo = await page.evaluate(materializePseudo);
      const cdp = await context.newCDPSession(page);
      sets.push(await declarationsAt(page, cdp, pseudo));
      if (width === WIDTHS[0]) html = await page.evaluate(snapshotInPage, { css: false });
    } finally {
      await context.close();
    }
  }
  const [wide, tablet, mobile] = sets;
  const block = (index, decls) => (decls.length ? `${index === 'body' ? 'body' : '.sbn' + index}{${decls.map(([n, v]) => `${n}:${v}`).join(';')}}` : '');
  const base = wide.map((e) => block(e.index, e.decls)).join('\n');
  // A narrower width writes its whole list only where it differs from the wider one; the import overlays it on the wider one
  const diff = (narrow, wider) => narrow.map((e) => (same(e.decls, wider.find((w) => w.index === e.index)?.decls) ? '' : block(e.index, e.decls))).filter(Boolean).join('\n');
  const css = `${base}\n@media (max-width:${TABLET_MAX}px){\n${diff(tablet, wide)}\n}\n@media (max-width:${MOBILE_MAX}px){\n${diff(mobile, tablet)}\n}\n`;
  return html.replace('</head>', `<style>${css.split('</style').join('<\\/style')}</style></head>`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const target = process.argv[2];
  if (!target) {
    console.error('usage: node flatten.mjs <url or file>');
    process.exit(2);
  }
  const { chromium } = await import('playwright').catch(() => import('@playwright/test'));
  const browser = await chromium.launch();
  try {
    const url = /^https?:|^file:/i.test(target) ? target : pathToFileURL(target).href;
    process.stdout.write(await flatten(browser, url));
  } finally {
    await browser.close();
  }
}
