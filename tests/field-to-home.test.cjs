"use strict";
// Dependency-free interaction checks for the case-study script.
// DOM elements and the clock are test doubles; this is not a browser/layout test.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const project = path.join(__dirname, "../projects/field-to-home");
const html = fs.readFileSync(path.join(project, "index.html"), "utf8");
const script = fs.readFileSync(path.join(project, "assets/case-study.js"), "utf8");
const decode = value => value.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#39;", "'");
const dasherToCamel = name => name.replace(/-([a-z])/g, (_, char) => char.toUpperCase());

function fakeElement(tag, attributes = {}, text = "") {
  const classes = new Set((attributes.class || "").split(/\s+/).filter(Boolean));
  return {
    tag,
    attributes: {...attributes},
    dataset: Object.fromEntries(Object.entries(attributes)
      .filter(([name]) => name.startsWith("data-"))
      .map(([name, value]) => [dasherToCamel(name.slice(5)), value])),
    lang: attributes.lang || "",
    textContent: text,
    children: [],
    parentElement: {classList: {toggle() {}}},
    disabled: Object.hasOwn(attributes, "disabled"),
    classList: {
      toggle(name, value) { value ? classes.add(name) : classes.delete(name); },
      contains(name) { return classes.has(name); },
    },
    hasAttribute(name) { return Object.hasOwn(this.attributes, name); },
    getAttribute(name) { return this.attributes[name] ?? null; },
    setAttribute(name, value) { this.attributes[name] = String(value); },
    matches(selector) { return selector === this.tag; },
    listeners: {},
    addEventListener(name, cb) { this.listeners[name] = cb; },
    click() { if (!this.disabled) this.listeners.click?.(); },
    append(...children) { this.children.push(...children); },
    replaceChildren(...children) { this.children = children; },
  };
}

function harness(initialPreference = null) {
  // Parse this static document's start tags to anchor selectors and data attributes
  // to the actual HTML; nested layout and rendering are deliberately not simulated.
  const elements = [...html.matchAll(/<([a-z][\w-]*)([^<>]*?)>/gi)].map(([all, tag, raw], index, matches) => {
    const attributes = {};
    for (const match of raw.matchAll(/([\w-]+)(?:\s*=\s*"([^"]*)")?/g)) {
      attributes[match[1]] = decode(match[2] || "");
    }
    const start = matches[index].index + all.length;
    const text = decode(html.slice(start).split("<")[0]).trim();
    return fakeElement(tag, attributes, text);
  });
  const id = value => {
    const found = elements.filter(element => element.attributes.id === value);
    assert.equal(found.length, 1, "Expected unique element #" + value);
    return found[0];
  };
  const query = selector => {
    if (selector === ".languages button") return elements.filter(e => e.tag === "button" && ["th", "en"].includes(e.lang));
    if (selector === ".engineering-panel") return elements.filter(e => e.classList.contains("engineering-panel"));
    const names = [...selector.matchAll(/\[([\w-]+)\]/g)].map(match => match[1]);
    assert.ok(names.length, "Unknown selector " + selector);
    return elements.filter(e => names.some(name => e.hasAttribute(name)));
  };
  const document = {
    documentElement: {lang: "th"},
    getElementById: id,
    querySelectorAll: query,
    querySelector: selector => query(selector)[0],
    createElement: tag => fakeElement(tag),
    hidden: false,
    listeners: {},
    addEventListener(name, cb) { this.listeners[name] = cb; },
  };
  const preferences = new Map(initialPreference ? [["worrapong-portfolio-language", initialPreference]] : []);
  const timers = new Map();
  let nextTimer = 0;
  const context = {
    document,
    window: {matchMedia: () => ({matches: true})},
    localStorage: {
      getItem(key) { return preferences.get(key) ?? null; },
      setItem(key, value) { preferences.set(key, value); },
    },
    setInterval(cb) { const timer = ++nextTimer; timers.set(timer, cb); return timer; },
    clearInterval(timer) { timers.delete(timer); },
  };
  vm.runInNewContext(script, context, {filename: "case-study.js"});
  const click = value => id(value).click();
  const choose = (attribute, value) => {
    const element = elements.find(e => e.getAttribute(attribute) === value);
    assert.ok(element, "Missing selector " + attribute + "=" + value);
    element.click();
    assert.equal(element.getAttribute("aria-pressed"), "true");
  };
  const language = value => query(".languages button").find(e => e.lang === value).click();
  const advance = () => [...timers.values()].forEach(callback => callback());
  return {id, click, choose, language, advance, document, timers, preferences, elements};
}

test("initial language defaults to Thai and respects the existing portfolio preference", () => {
  const th = harness();
  assert.equal(th.document.documentElement.lang, "th");
  assert.equal(th.id("supply-heading").textContent, "ปลูกผักที่ฟาร์ม");
  const en = harness("en");
  assert.equal(en.document.documentElement.lang, "en");
  assert.equal(en.id("supply-heading").textContent, "Grow at the farm");
  assert.equal(en.id("eng-heading").textContent, "Evaluate synthetic observations");
  en.language("th");
  assert.equal(en.preferences.get("worrapong-portfolio-language"), "th");
  assert.equal(en.id("supply-heading").textContent, "ปลูกผักที่ฟาร์ม");
});

test("supply journey supports every step, playback, pause, boundaries, replay", () => {
  const h = harness("en");
  for (let i = 0; i < 5; i++) {
    h.choose("data-supply", String(i));
    assert.equal(h.id("supply-count").textContent, (i + 1) + " / 5");
  }
  assert.equal(h.id("supply-next").disabled, true);
  assert.equal(h.id("supply-play").textContent, "Replay");
  h.click("supply-play");
  assert.equal(h.id("supply-count").textContent, "1 / 5");
  assert.equal(h.id("supply-play").textContent, "Pause");
  h.advance();
  assert.equal(h.id("supply-count").textContent, "2 / 5");
  h.click("supply-play");
  assert.equal(h.timers.size, 0);
  h.advance();
  assert.equal(h.id("supply-count").textContent, "2 / 5");
  h.click("supply-prev");
  assert.equal(h.id("supply-count").textContent, "1 / 5");
  assert.equal(h.id("supply-prev").disabled, true);
  h.click("supply-play");
  for (let i = 0; i < 4; i++) h.advance();
  assert.equal(h.id("supply-count").textContent, "5 / 5");
  assert.equal(h.timers.size, 0);
  assert.equal(h.id("supply-play").textContent, "Replay");
});

test("all five roles have three steps, bilingual labels and an evidence boundary", () => {
  const h = harness("en");
  const titles = {
    customer: "Buy fresh food",
    farmer: "Manage the farm",
    store: "Manage the shop",
    agent: "Plan deliveries",
    driver: "Pick up and deliver",
  };
  for (const [key, title] of Object.entries(titles)) {
    h.choose("data-role-key", key);
    assert.equal(h.id("role-title").textContent, title);
    assert.equal(h.id("role-steps").children.length, 3);
    assert.ok(h.id("role-note").textContent);
  }
  h.language("th");
  assert.equal(h.id("role-device").textContent, "แท็บเล็ต");
  assert.equal(h.id("role-steps").children.length, 3);
  h.choose("data-role-key", "customer");
  assert.match(h.id("role-note").textContent, /ไม่ใช่คำสั่งซื้อ/);
});

test("normal, offline and reconnect scenarios have three steps and explicit network state", () => {
  const h = harness("en");
  for (const [scenario, network] of [["normal", "HTTP"], ["offline", "Offline"], ["reconnect", "Reconnected"]]) {
    h.choose("data-scenario", scenario);
    assert.equal(h.id("network-state").textContent, network);
    assert.equal(h.id("eng-count").textContent, "1 / 3");
    h.click("eng-next");
    assert.equal(h.id("eng-count").textContent, "2 / 3");
    h.click("eng-next");
    assert.equal(h.id("eng-count").textContent, "3 / 3");
    assert.equal(h.id("eng-next").disabled, true);
    h.click("eng-prev");
    assert.equal(h.id("eng-count").textContent, "2 / 3");
  }
  h.click("eng-play");
  h.advance();
  assert.equal(h.id("eng-play").textContent, "Replay");
  assert.equal(h.timers.size, 0);
  h.language("th");
  assert.equal(h.id("network-state").textContent, "เชื่อมต่ออีกครั้ง");
  assert.equal(h.id("eng-count").textContent, "3 / 3");
});

test("switching scenarios and hiding the document stops playback timers", () => {
  const h = harness("en");
  h.click("eng-play");
  assert.equal(h.timers.size, 1);
  h.choose("data-scenario", "offline");
  assert.equal(h.timers.size, 0);
  h.click("eng-play");
  h.click("supply-play");
  assert.equal(h.timers.size, 2);
  h.document.hidden = true;
  h.document.listeners.visibilitychange();
  assert.equal(h.timers.size, 0);
  assert.equal(h.id("supply-play").textContent, "Play journey");
  assert.equal(h.id("eng-play").textContent, "Play scenario");
});

test("portal links are direct, bilingual, and explain restricted access", () => {
  const h = harness("en");
  const url = "https://field-to-home-smart-farming.fond-hippo-4843.chatgpt.site";
  for (const id of ["portal-hero", "portal-role"]) {
    assert.equal(h.id(id).getAttribute("href"), url);
    assert.equal(h.id(id).getAttribute("target"), "_blank");
    assert.match(h.id(id).getAttribute("rel"), /noopener/);
    assert.equal(h.id(id).textContent, "Open interactive portal ↗");
  }
  assert.match(h.id("portal-access").textContent, /requires authorized access/);
  h.language("th");
  assert.equal(h.id("portal-hero").textContent, "เปิดระบบทดลองใช้งาน ↗");
  assert.match(h.id("portal-access").textContent, /ผู้ได้รับอนุญาต/);
});

test("technical details are collapsed by default and closing them stops playback", () => {
  const h = harness("en");
  const details = h.id("technical-details");
  assert.equal(details.tag, "details");
  assert.equal(details.hasAttribute("open"), false);
  details.open = true;
  h.click("eng-play");
  assert.equal(h.timers.size, 1);
  details.open = false;
  details.listeners.toggle();
  assert.equal(h.timers.size, 0);
});

test("customer workflow prioritizes products available now", () => {
  const h = harness("en");
  h.choose("data-role-key", "customer");
  const headings = h.id("role-steps").children.map(li => li.children[0].textContent);
  assert.deepEqual(headings, ["Find products", "Buy available products", "Track and receive"]);
  assert.match(h.id("role-note").textContent, /not an order/);
});
