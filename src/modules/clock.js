import { $$ } from "./dom.js";

export function initClock(timezone) {
  const targets = $$("[data-clock]");
  const format = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: timezone,
  });

  const tick = () => {
    const now = format.format(new Date());
    targets.forEach((node) => (node.textContent = now));
  };

  tick();
  setInterval(tick, 15000);
}
