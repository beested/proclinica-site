"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const revealSelectors = [
      ".section-heading",
      ".content-grid > *",
      ".split-layout > *",
      ".business-layout > *",
      ".contact-layout > *",
      ".footer-quality-layout > *",
      ".quick-grid > *",
      ".services-grid > *",
      ".feature-grid > *",
      ".exam-grid > *",
      ".step-list > *",
      ".business-service-grid > *",
      ".business-flow-list > *",
      ".faq-summary-grid > *",
      ".faq-preparation-grid > *",
      ".preparation-list > *",
      ".faq-list > *",
      ".info-band-layout > *"
    ];

    const setupElements = () => {
      revealSelectors.forEach((selector) => {
        document.querySelectorAll<HTMLElement>(selector).forEach((element, index) => {
          if (!element.dataset.reveal) element.dataset.reveal = "up";
          element.classList.remove("is-visible");
          element.style.setProperty("--reveal-index", String(Math.min(index, 6)));
        });
      });
    };

    setupElements();

    const animatedElements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animatedElements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -12% 0px",
        threshold: 0.14
      }
    );

    animatedElements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
