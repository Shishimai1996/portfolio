"use client";

import { useEffect } from "react";
import { startSmoothScroll } from "./lib/smoothScroll";
import { Header } from "../app/component/header";
import HelloOverlay from "./component/hello";
import TabSetting from "./component/tabs";
import Contact from "./component/contact";
import { scrollToSection } from "./lib/constants/sections";

export default function AppWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  // Inertia scrolling for the whole page (off for reduced-motion users).
  useEffect(() => startSmoothScroll(), []);

  return (
    <div style={{ minHeight: "100vh", position: "relative" }}>
      <header>
        {/* Header search jumps to the matching section */}
        <Header onValueChange={scrollToSection} />
      </header>

      <main
        style={{
          minHeight: "auto",
          position: "relative",
          // Matches the fixed header height; the section nav sticks right below it.
          paddingTop: "70px",
        }}
      >
        {children}

        <HelloOverlay />
        <TabSetting />
      </main>

      <Contact />
    </div>
  );
}
