"use client";

import { useEffect } from "react";

// Homepage sections in page order. Sections without a header link (such as
// skills) still count, so the marker clears while they are in view.
const sectionIds = ["projects", "more-work", "experience", "education", "skills", "about", "contact"];

/**
 * Marks the header link of the section currently in view with
 * aria-current="location". Mounted only on the homepage, so the marker is
 * cleared on every other page.
 */
export function SectionSpy() {
  useEffect(() => {
    let frame = 0;

    function update() {
      frame = 0;
      const line = window.innerHeight * 0.35;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let active: string | null = null;
      if (atBottom) {
        active = "contact";
      } else {
        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= line) active = id;
        }
      }
      for (const link of document.querySelectorAll<HTMLElement>("[data-nav-section]")) {
        if (link.dataset.navSection === active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      for (const link of document.querySelectorAll<HTMLElement>("[data-nav-section]")) {
        link.removeAttribute("aria-current");
      }
    };
  }, []);

  return null;
}
