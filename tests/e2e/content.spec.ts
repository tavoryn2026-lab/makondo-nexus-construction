import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import { about } from "../../src/content/about";
import { businessRecords } from "../../src/content/business-records";
import { careerSupport } from "../../src/content/career-support";
import { contact } from "../../src/content/contact";
import { facts } from "../../src/content/facts";
import { home } from "../../src/content/home";
import { images } from "../../src/content/images";
import { privacy } from "../../src/content/privacy";
import { processSteps, serviceLines, tenderTiers } from "../../src/content/services";
import { site } from "../../src/content/site";
import { tenderPricing } from "../../src/content/tender-pricing";
import type { ImageAsset } from "../../src/types/content";

/**
 * Content rules for the real company, checked on every run: facts come only
 * from src/content/facts.ts (what the company publishes), nothing invented,
 * no leftovers from the fictional demonstration, South African English, and
 * every image present and described.
 */

// Pure data checks: run once, not per browser project.
test.skip(({ isMobile }) => isMobile, "Content checks run once");

const allContent = {
  site,
  home,
  about,
  tenderPricing,
  businessRecords,
  contact,
  careerSupport,
  privacy,
  serviceLines,
  tenderTiers,
  processSteps,
};

function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => collectStrings(v, out));
  else if (value && typeof value === "object")
    Object.values(value).forEach((v) => collectStrings(v, out));
  return out;
}

const copy = collectStrings(allContent);

/** Every source file under src, for checks on code as well as content. */
function sourceFiles(dir = "src"): string[] {
  return readdirSync(dir).flatMap((name) => {
    const file = path.join(dir, name);
    return statSync(file).isDirectory() ? sourceFiles(file) : [file];
  });
}

test("tender fees and limits match the published facts", () => {
  const { readinessReview, smallPricing, standardPricing } = facts.tenderTiers;
  expect(tenderTiers.map((tier) => tier.fromZAR)).toEqual([
    readinessReview.fromZAR,
    smallPricing.fromZAR,
    standardPricing.fromZAR,
  ]);
  expect(tenderTiers[0].limits).toContain(`Up to ${readinessReview.maxHours} hours`);
  expect(tenderTiers[1].limits).toContain(`Up to ${smallPricing.maxHours} hours`);
  expect(tenderTiers[2].limits).toContain(`Up to ${standardPricing.maxHours} hours`);
});

test("contact details are the company's published ones", () => {
  expect(site.contact.email.href).toBe(`mailto:${facts.email}`);
  expect(site.contact.phone.href).toBe(`tel:${facts.phoneInternational}`);
  expect(site.contact.whatsapp.href).toBe(`https://wa.me/${facts.whatsappNumber}`);
  expect(site.contact.address.value).toBe(facts.registeredOffice);
  expect(site.legalName).toBe(facts.legalName);
  expect(site.registrationNumber).toBe(facts.registrationNumber);
});

test("every rand amount and email address in the copy is a published one", () => {
  const published = new Set(Object.values(facts.tenderTiers).map((tier) => tier.fromZAR as number));
  for (const text of copy) {
    for (const match of text.matchAll(/R[\s ]?(\d[\d\s ]*)/g)) {
      const amount = Number(match[1].replace(/[\s ]/g, ""));
      expect(published.has(amount), text).toBe(true);
    }
    for (const email of text.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) ?? []) {
      expect(email, text).toBe(facts.email);
    }
  }
});

test("copy makes no invented credentials, awards, testimonials or statistics", () => {
  const banned =
    /\b(award-winning|testimonials?|accredit(ed|ation)|certified|ISO ?\d{3,5}|CIDB|NHBRC|trusted by|years of experience|industry[- ]leading|leading|number one|#1|satisfied clients|happy clients)\b/i;
  expect(copy.filter((text) => banned.test(text))).toEqual([]);
  // Awards and guarantees may appear only as something that is not offered.
  for (const text of copy.filter((t) => /guarantee|award/i.test(t))) {
    expect(text, text).toMatch(/\b(no|not|nobody|can still lose|guarantees of)\b|^Guarantee /i);
  }
  // No percentages or "N+ projects" style statistics.
  expect(copy.filter((text) => /\d+\s?%|\d+\+\s?(projects|clients|years)/i.test(text))).toEqual([]);
});

test("nothing from the fictional demonstration remains", () => {
  const leftovers =
    /Makondo Nexus Construction|fictional (company|demonstration|project)|hello@example\.com|Placeholder address|residential construction|commercial construction/i;
  const offenders = sourceFiles().filter((file) => {
    if (!/\.(tsx?|css|md)$/.test(file)) return false;
    return leftovers.test(readFileSync(file, "utf8"));
  });
  expect(offenders).toEqual([]);
});

test("copy uses South African (British) English spellings", () => {
  const american =
    /\b(color|colors|center|centers|program|programs|organization|organize[ds]?|inquiry|inquire|meter|meters|favorite|behavior|neighbor|neighbors|labor|analyze)\b/i;
  expect(copy.filter((text) => american.test(text))).toEqual([]);
});

test("every image exists, is described and placeholders say so", () => {
  for (const [key, image] of Object.entries(images) as [string, ImageAsset][]) {
    const file = path.join("public", image.src);
    expect(existsSync(file), `${key}: missing ${file}`).toBe(true);
    expect(image.alt.length, `${key}: alt text`).toBeGreaterThan(15);
    if (image.isPlaceholder) expect(image.alt, `${key}: placeholder alt`).toMatch(/^Placeholder /);
  }
});
