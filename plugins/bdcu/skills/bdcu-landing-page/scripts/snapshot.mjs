#!/usr/bin/env node
/**
 * Draws a page in a browser and writes it out as plain HTML: the DOM as it stands once the scripts have run, with every
 * stylesheet the page loaded (a <link>, a <style>, or one a script injected, such as Tailwind's CDN build) folded into one
 * <style>, and no script left. The import reads HTML, so a page that is drawn by JavaScript must go through this first.
 *
 *   node snapshot.mjs <url or file> > page.html
 *
 * Needs `playwright` (or `@playwright/test`) and a Chromium. Nothing here is sent anywhere.
 */
import { pathToFileURL } from 'node:url';

/** Runs in the page. Returns the HTML to import. */
export async function snapshotInPage(options = {}) {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  // Scroll through once so what loads or appears on scroll is in the DOM
  for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
    window.scrollTo(0, y);
    await wait(80);
  }
  window.scrollTo(0, 0);
  await wait(500);

  // Addresses are written in full, so they still work once the page is somewhere else (the import takes https pictures only).
  // A page opened from a file keeps its relative addresses: there is no site to point to.
  const online = /^https?:$/.test(location.protocol);
  const absolute = (value, base = document.baseURI) => {
    const v = (value || '').trim();
    if (!online || !v || v.startsWith('#') || /^(data:|mailto:|tel:|javascript:|about:|blob:)/i.test(v)) return value;
    try {
      return new URL(v, base).href;
    } catch {
      return value;
    }
  };
  const inCss = (text, base) => text.replace(/url\(\s*(["']?)([^)"']+)\1\s*\)/g, (whole, _q, u) => (absolute(u, base) === u ? whole : `url("${absolute(u, base)}")`));

  let css = '';
  const keepLinks = [];
  // `css: false`: the caller writes the styles itself (flatten.mjs), so the sheets of the page are not folded in
  for (const sheet of options.css === false ? [] : Array.from(document.styleSheets)) {
    try {
      css += inCss(Array.from(sheet.cssRules).map((r) => r.cssText).join('\n'), sheet.href || document.baseURI) + '\n';
    } catch {
      // A sheet of another origin cannot be read: its link stays (web fonts are the usual case)
      if (sheet.ownerNode && sheet.ownerNode.tagName === 'LINK' && !/^https?:\/\/fonts\.googleapis\.com\//i.test(sheet.ownerNode.getAttribute('href') || '')) keepLinks.push(sheet.ownerNode.outerHTML);
    }
  }

  const clone = document.documentElement.cloneNode(true);
  // The Google Fonts link stays as it is: the import reads the fonts the page asks for from it
  const fontLink = (el) => /^https?:\/\/fonts\.googleapis\.com\//i.test(el.getAttribute('href') || '');
  for (const el of Array.from(clone.querySelectorAll('script, noscript, style, link[rel~="stylesheet"], link[rel~="preload"], link[rel~="modulepreload"]'))) if (!fontLink(el)) el.remove();
  // What the host adds to the page and the author never wrote (the Netlify badge)
  for (const el of Array.from(clone.querySelectorAll('#nl-badge-frame, iframe[title="Powered by Netlify"]'))) el.remove();
  for (const el of Array.from(clone.querySelectorAll('img[src], source[src], video[src], video[poster], audio[src]'))) {
    for (const name of ['src', 'poster']) if (el.hasAttribute(name)) el.setAttribute(name, absolute(el.getAttribute(name)));
  }
  for (const el of Array.from(clone.querySelectorAll('[srcset]'))) {
    el.setAttribute('srcset', el.getAttribute('srcset').split(',').map((part) => { const [u, ...rest] = part.trim().split(/\s+/); return [absolute(u), ...rest].join(' '); }).join(', '));
  }
  for (const el of Array.from(clone.querySelectorAll('a[href]'))) el.setAttribute('href', absolute(el.getAttribute('href')));
  for (const el of Array.from(clone.querySelectorAll('[style*="url("]'))) el.setAttribute('style', inCss(el.getAttribute('style'), document.baseURI));
  // The root of a single-page app (#root, #__next, #app) only holds the page: its children are the sections of the page
  const body = clone.querySelector('body');
  for (let guard = 0; body && guard < 3; guard += 1) {
    const kids = Array.from(body.children);
    const only = kids.length === 1 ? kids[0] : null;
    const plain = only && only.tagName === 'DIV' && (['root', '__next', 'app', '___gatsby', '__nuxt'].includes(only.id) || (!only.id && !only.className));
    const styled = only && only.getAttribute('style');
    if (!plain || styled) break;
    only.replaceWith(...Array.from(only.childNodes));
  }
  const head = clone.querySelector('head');
  if (head) {
    head.insertAdjacentHTML('beforeend', keepLinks.join('') + (options.css === false ? '' : '<style>' + css.split('</style').join('<\/style') + '</style>'));
  }
  return '<!doctype html>\n' + clone.outerHTML;
}

export async function snapshot(browser, url, { width = 1280 } = {}) {
  const context = await browser.newContext({ viewport: { width, height: 900 } });
  try {
    const page = await context.newPage();
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => page.goto(url, { waitUntil: 'load' }));
    await page.waitForTimeout(1000);
    return await page.evaluate(snapshotInPage);
  } finally {
    await context.close();
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const target = process.argv[2];
  if (!target) {
    console.error('usage: node snapshot.mjs <url or file>');
    process.exit(2);
  }
  const { chromium } = await import('playwright').catch(() => import('@playwright/test'));
  const browser = await chromium.launch();
  try {
    const url = /^https?:|^file:/i.test(target) ? target : pathToFileURL(target).href;
    process.stdout.write(await snapshot(browser, url));
  } finally {
    await browser.close();
  }
}
