import { useCallback, useEffect, useRef, useState } from "react";

export default function useScrollProgressIndex(count: number) {
  const stageRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    let frame = 0;

    const updateActiveIndex = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const stage = stageRef.current;
        const sticky = stickyRef.current;
        if (!stage || !sticky || count < 1) return;

        const stageTop = stage.getBoundingClientRect().top + window.scrollY;
        const scrollY = window.scrollY;
        let nextIndex: number | null = null;

        if (scrollY >= stageTop && scrollY < stageTop + stage.offsetHeight) {
          const scrollDistance = Math.max(1, stage.offsetHeight - sticky.offsetHeight);
          const progress = Math.min(1, Math.max(0, (scrollY - stageTop) / scrollDistance));
          nextIndex = Math.round(progress * (count - 1));
        }

        if (nextIndex !== activeIndexRef.current) {
          activeIndexRef.current = nextIndex;
          setActiveIndex(nextIndex);
        }
      });
    };

    window.addEventListener("scroll", updateActiveIndex, { passive: true });
    window.addEventListener("resize", updateActiveIndex);
    updateActiveIndex();

    return () => {
      window.removeEventListener("scroll", updateActiveIndex);
      window.removeEventListener("resize", updateActiveIndex);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [count]);

  const navigateToIndex = useCallback(
    (index: number) => {
      if (index < 0 || index >= count) return;

      const stage = stageRef.current;
      const sticky = stickyRef.current;
      if (!stage || !sticky) {
        activeIndexRef.current = index;
        setActiveIndex(index);
        return;
      }

      const stageTop = stage.getBoundingClientRect().top + window.scrollY;
      const scrollDistance = Math.max(0, stage.offsetHeight - sticky.offsetHeight);
      const progress = count > 1 ? index / (count - 1) : 0;
      window.scrollTo({
        top: stageTop + scrollDistance * progress,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    },
    [count]
  );

  return { stageRef, stickyRef, activeIndex, navigateToIndex };
}
