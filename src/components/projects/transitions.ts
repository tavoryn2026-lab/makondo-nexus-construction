/**
 * View-transition names and types shared by project cards, the project
 * filter and the case-study page. Browsers without the View Transitions API,
 * and people who prefer reduced motion, get instant changes instead.
 */

/** Transition type added when the project filter changes. */
export const FILTER_TRANSITION = "project-filter";

/** Shared name that pairs a card image with its case-study cover. */
export const projectImageName = (slug: string) => `project-image-${slug}`;
