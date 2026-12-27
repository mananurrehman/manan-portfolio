import { useEffect, useRef, useState } from "react";

// Map the native scroll range of a sticky chapter to [0,1]. No scroll interception.
export function useProgress(compact: boolean) {
  const section = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (compact) return;
    const target = section.current!;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const {top, height} = target.getBoundingClientRect();
      const sticky = target.firstElementChild!;
      const range = height - sticky.clientHeight;
      const start = parseFloat(getComputedStyle(sticky).top);
      if (range > 1 && Number.isFinite(start)) {
        setProgress(Math.max(0, Math.min(1, (start - top) / range)));
      } else {
        // The phone layout uses a shorter, non-sticky walkthrough.
        const travel = Math.max(1, height * .7);
        setProgress(Math.max(0, Math.min(1, (innerHeight * .44 - top) / travel)));
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) window.addEventListener("scroll", schedule, {passive:true});
      else window.removeEventListener("scroll", schedule);
      schedule();
    });
    observer.observe(target);
    window.addEventListener("resize", schedule);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [compact]);
  return {section, progress};
}
