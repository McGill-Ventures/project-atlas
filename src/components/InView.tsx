"use client";

import { useEffect } from "react";

// Marks [data-reveal] elements with data-in once 20% visible or already scrolled past. Mounted once in the layout.
export function InView() {
  useEffect(() => {
    // ponytail: an element taller than five viewports never reaches 20%, give it a smaller target if one shows up
    const io = new IntersectionObserver(
      (entries) => {
        for (const { target, intersectionRatio, boundingClientRect } of entries) {
          if (intersectionRatio < 0.2 && boundingClientRect.top >= 0) continue;
          target.setAttribute("data-in", "");
          io.unobserve(target);
        }
      },
      { threshold: 0.2 },
    );
    const watch = (root: Element | Document) => {
      if (root instanceof Element && root.matches("[data-reveal]:not([data-in])")) io.observe(root);
      root.querySelectorAll("[data-reveal]:not([data-in])").forEach((el) => io.observe(el));
    };
    watch(document);
    // client renders (hydration, Fast Refresh, route changes) can add new reveal targets after mount
    const mo = new MutationObserver((records) => {
      for (const record of records) for (const node of record.addedNodes) if (node instanceof Element) watch(node);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
