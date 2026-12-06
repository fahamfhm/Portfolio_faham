import { useEffect } from "react";

/** Reveals every [data-reveal] element as it enters the viewport. */
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (typeof IntersectionObserver === "undefined") {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const exclusiveEls = els.filter((el) => el.dataset.reveal === "exclusive");
    const intersectingExclusive = new Set<HTMLElement>();
    const updateExclusiveReveal = () => {
      const focusLine = window.innerHeight * 0.42;
      let activeElement: HTMLElement | null = null;
      let closestDistance = Infinity;

      intersectingExclusive.forEach((el) => {
        const distance = Math.abs(el.getBoundingClientRect().top - focusLine);
        if (distance < closestDistance) {
          closestDistance = distance;
          activeElement = el;
        }
      });

      exclusiveEls.forEach((el) => {
        el.classList.toggle("is-visible", el === activeElement);
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!(entry.target instanceof HTMLElement)) return;

          if (entry.target.dataset.reveal === "exclusive") {
            if (entry.isIntersecting) intersectingExclusive.add(entry.target);
            else intersectingExclusive.delete(entry.target);
            return;
          }

          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
        updateExclusiveReveal();
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
    );

    if (exclusiveEls.length > 0) {
      window.addEventListener("scroll", updateExclusiveReveal, { passive: true });
      window.addEventListener("resize", updateExclusiveReveal);
    }

    els.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", updateExclusiveReveal);
      window.removeEventListener("resize", updateExclusiveReveal);
    };
  }, []);
}
