"use client";

import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  SECTIONS,
  SECTION_SCROLL_OFFSET,
  scrollToSection,
} from "../lib/constants/sections";
import Profile from "./profile";
import Resume from "./resume";
import Skill from "./skill";
import Work from "./work";

// How long to ignore scroll-spy updates after a nav click, so the indicator
// doesn't flicker through intermediate sections during smooth scrolling.
const CLICK_LOCK_MS = 1300; // a bit longer than the Lenis scroll (1.1s)

/**
 * Single-page layout: a sticky section nav followed by every section.
 * The nav highlights the section currently under it (scroll spy).
 */
const TabSetting: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isReady = i18n.isInitialized;
  const [active, setActive] = useState(0);
  const lockUntil = useRef(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (Date.now() < lockUntil.current) return;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) {
        setActive(SECTIONS.length - 1);
        return;
      }
      let current = 0;
      SECTIONS.forEach((section, index) => {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= SECTION_SCROLL_OFFSET + 40) {
          current = index;
        }
      });
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const goTo = (index: number) => {
    lockUntil.current = Date.now() + CLICK_LOCK_MS;
    setActive(index);
    scrollToSection(index);
  };

  const content: Record<(typeof SECTIONS)[number]["id"], React.ReactNode> = {
    profile: <Profile onNavigate={goTo} />,
    skill: <Skill />,
    work: <Work />,
    resume: <Resume />,
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Box
        component="nav"
        aria-label="Sections"
        sx={{
          position: "sticky",
          top: "70px",
          zIndex: 10,
          borderBottom: "1px solid var(--pf-border)",
          background: "rgba(var(--pf-bg-rgb), 0.82)",
          backdropFilter: "blur(10px)",
        }}
      >
        <Tabs
          value={active}
          onChange={(_event, index: number) => goTo(index)}
          centered
          sx={{
            "& .MuiTabs-indicator": {
              backgroundColor: "var(--pf-accent)",
              height: "3px",
              borderRadius: "2px",
            },
          }}
        >
          {SECTIONS.map((section) => (
            <Tab
              key={section.id}
              label={isReady ? t(section.label) : section.label}
              aria-controls={section.id}
              sx={{
                color: "var(--pf-text-muted)",
                fontWeight: 600,
                fontSize: { xs: "0.85rem", md: "0.95rem" },
                textTransform: "uppercase",
                letterSpacing: "0.4px",
                transition: "all 0.2s ease",
                minWidth: { xs: 0, sm: 90 },
                px: { xs: 1.5, md: 3 },
                py: 1.25,
                "&:hover": {
                  color: "var(--pf-text-primary)",
                  background: "var(--pf-surface)",
                },
                "&.Mui-selected": {
                  color: "var(--pf-text-primary)",
                  fontWeight: 700,
                },
              }}
            />
          ))}
        </Tabs>
      </Box>

      {SECTIONS.map((section, index) => (
        <Box
          key={section.id}
          component="section"
          id={section.id}
          sx={{
            px: { xs: 2, md: 3 },
            // Subtle separator between sections (not above the hero).
            borderTop: index === 0 ? "none" : "1px solid var(--pf-border)",
          }}
        >
          {content[section.id]}
        </Box>
      ))}
    </Box>
  );
};

export default TabSetting;
