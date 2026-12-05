import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import { about } from "../../src/content/about";
import { contact } from "../../src/content/contact";
import { home } from "../../src/content/home";
import { images } from "../../src/content/images";
import { processPage, processSteps } from "../../src/content/process";
import { projects, projectsPage } from "../../src/content/projects";
import { services, servicesPage } from "../../src/content/services";
import { site } from "../../src/content/site";
import type { ImageAsset } from "../../src/types/content";

/**
 * Content rules from the project brief, checked on every run:
 * fictional labelling, no invented credentials, South African English,
 * and every image present, described and credited.
 */

// Pure data checks: run once, not per browser project.
test.skip(({ isMobile }) => isMobile, "Content checks run once");

const allContent = {
  site,
  home,
  about,
  services,
  servicesPage,
  projects,
  projectsPage,
  processSteps,
  processPage,
  contact,
};

function collectStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => collectStrings(v, out));
  else if (value && typeof value === "object")
    Object.values(value).forEach((v) => collectStrings(v, out));
  return out;
}

const copy = collectStrings(allContent);

test("every project is flagged fictional and well formed", () => {
  expect(projects).toHaveLength(6);
  const slugs = new Set<string>();
  const serviceSlugs = new Set(services.map((s) => s.slug));
  for (const project of projects) {
    expect(project.isFictional, project.slug).toBe(true);
    expect(slugs.has(project.slug), `duplicate slug ${project.slug}`).toBe(false);
    slugs.add(project.slug);
    expect(project.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(project.specs.budgetZAR).toBeGreaterThan(0);
    expect(Number.isInteger(project.specs.budgetZAR)).toBe(true);
    for (const s of project.specs.services)
      expect(serviceSlugs.has(s), `${project.slug}: ${s}`).toBe(true);
  }
  expect(new Set(projects.map((p) => p.sector))).toEqual(
    new Set(["residential", "commercial", "civil"]),
  );
});

test("projects page states that all projects are fictional", () => {
  expect(projectsPage.notice).toMatch(/fictional demonstration/i);
  expect(projectsPage.notice).toMatch(/do not show work by this company/i);
});

test("copy makes no invented credentials, awards, testimonials or statistics", () => {
  const banned =
    /\b(award(s|-winning)?|testimonials?|accredit(ed|ation)|certified|ISO ?\d{3,5}|CIDB|NHBRC|trusted by|years of experience|industry[- ]leading|leading|number one|#1|guarantee[ds]?|satisfied clients|happy clients)\b/i;
  const offenders = copy.filter((text) => banned.test(text));
  expect(offenders).toEqual([]);
  // No percentages or "N+ projects" style statistics.
  expect(copy.filter((text) => /\d+\s?%|\d+\+\s?(projects|clients|years)/i.test(text))).toEqual([]);
});

test("copy uses South African (British) English spellings", () => {
  const american =
    /\b(color|colors|center|centers|program|programs|organization|organize[ds]?|inquiry|inquire|meter|meters|favorite|behavior|neighbor|neighbors|labor|analyze)\b/i;
  expect(copy.filter((text) => american.test(text))).toEqual([]);
});

test("every image exists, is described and is either a labelled placeholder or credited", () => {
  const credits = readFileSync(path.join("public", "images", "CREDITS.md"), "utf8");
  for (const [key, image] of Object.entries(images) as [string, ImageAsset][]) {
    const file = path.join("public", image.src);
    expect(existsSync(file), `${key}: missing ${file}`).toBe(true);
    expect(image.alt.length, `${key}: alt text`).toBeGreaterThan(15);
    if (image.isPlaceholder) {
      expect(image.alt, `${key}: placeholder alt`).toMatch(/^Placeholder /);
    } else {
      expect(image.credit, `${key}: photographs need a credit`).toBeDefined();
      expect(credits, `${key}: CREDITS.md entry`).toContain(image.src.replace(/^\//, ""));
      expect(credits).toContain(image.credit!.sourceUrl);
    }
  }
});

test("project images are labelled fictional while they are placeholders", () => {
  for (const project of projects) {
    for (const image of [project.coverImage, ...project.gallery]) {
      if (image.isPlaceholder) expect(image.alt, project.slug).toMatch(/\(fictional\)$/);
    }
  }
});
