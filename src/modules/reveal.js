import { $$, reducedMotion } from "./dom.js";

let observer;

export function observeReveal(scope = document) {
  const items = $$(".reveal:not(.is-visible)", scope);
  if (reducedMotion() || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
  );
  items.forEach((item) => observer.observe(item));
}
