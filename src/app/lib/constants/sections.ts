import { smoothScrollTo } from "../smoothScroll";

// Page sections, in display order. Indexes are shared with the search list
// (searchWords.ts `page`) and the hero buttons in profile.tsx.
export const SECTIONS = [
  { id: "profile", label: "tabs.profile" },
  { id: "skill", label: "tabs.skill" },
  { id: "work", label: "tabs.work" },
  { id: "resume", label: "tabs.resume" },
] as const;

// Fixed header (70px) + sticky section nav (~49px).
export const SECTION_SCROLL_OFFSET = 120;

export const scrollToSection = (index: number) => {
  const section = SECTIONS[index];
  if (!section) return;
  const el = document.getElementById(section.id);
  if (!el) return;
  // Index 0 goes to the very top so the hero isn't tucked under the nav.
  const top =
    index === 0
      ? 0
      : el.getBoundingClientRect().top + window.scrollY - SECTION_SCROLL_OFFSET + 1;
  smoothScrollTo(top);
};
