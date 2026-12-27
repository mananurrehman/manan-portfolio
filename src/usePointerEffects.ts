import { useEffect } from "react";

// Update only the element currently being explored, at most once per frame.
export function usePointerEffects(disabled: boolean) {
  useEffect(() => {
    if (disabled) return;
    const fine = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const hero = document.getElementById("home")!;
    const selectors = ".btn, .study summary, .skill-grid article, .cloud-path li, .workload, .stage-detail, .socials a";
    let focused: HTMLElement | null = null;
    let frame = 0;
    let lastEvent: PointerEvent | undefined;

    function clear(element:HTMLElement | null) {
      if (!element) return;
      element.classList.remove("tracking");
      for (const key of ["--px","--py","--dx","--dy"]) element.style.removeProperty(key);
    }
    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      clear(focused);
      clear(hero);
      focused = null;
    }
    function track(element:HTMLElement, x:number, y:number) {
      const bounds = element.getBoundingClientRect();
      const dx = (x-bounds.left)/bounds.width;
      const dy = (y-bounds.top)/bounds.height;
      element.style.setProperty("--px", (dx*100).toFixed(2)+"%");
      element.style.setProperty("--py", (dy*100).toFixed(2)+"%");
      element.style.setProperty("--dx", (dx*2-1).toFixed(3));
      element.style.setProperty("--dy", (dy*2-1).toFixed(3));
      element.classList.add("tracking");
    }
    function draw() {
      frame = 0;
      if (!lastEvent || !(lastEvent.target instanceof Element)) return;
      const {target,clientX,clientY} = lastEvent;
      if (hero.contains(target)) track(hero, clientX, clientY);
      else if (hero.classList.contains("tracking")) clear(hero);
      const next = target.closest<HTMLElement>(selectors);
      if (next !== focused) clear(focused);
      focused = next;
      if (focused) track(focused,clientX,clientY);
    }
    function move(event:PointerEvent) {
      if (!fine.matches || event.pointerType==="touch") return;
      lastEvent = event;
      if (!frame) frame = requestAnimationFrame(draw);
    }
    window.addEventListener("pointermove",move,{passive:true});
    window.addEventListener("scroll",reset,{passive:true});
    document.documentElement.addEventListener("pointerleave",reset);
    window.addEventListener("blur",reset);
    fine.addEventListener("change",reset);
    return () => {
      reset();
      window.removeEventListener("pointermove",move);
      window.removeEventListener("scroll",reset);
      document.documentElement.removeEventListener("pointerleave",reset);
      window.removeEventListener("blur",reset);
      fine.removeEventListener("change",reset);
    };
  },[disabled]);
}
