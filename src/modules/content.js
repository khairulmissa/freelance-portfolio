import { $, el } from "./dom.js";
import { observeReveal } from "./reveal.js";

const price = (from) => (from ? `From RM ${from.toLocaleString("en-MY")}` : "Quoted per project");

export function renderServices(services) {
  const grid = $("[data-services]");
  if (!grid) return;
  grid.replaceChildren(
    ...services.map((service, index) =>
      el("article", { class: "service reveal" }, [
        el("p", { class: "service-num", text: `${String.fromCharCode(65 + index)}` }),
        el("h3", { class: "service-title", text: service.title }),
        el("p", { class: "service-summary", text: service.summary }),
        el("ul", { class: "service-list" }, service.includes.map((item) => el("li", { text: item }))),
        el("dl", { class: "service-terms" }, [
          el("div", {}, [el("dt", { text: "Timeline" }), el("dd", { text: service.timeline })]),
          el("div", {}, [el("dt", { text: "Price" }), el("dd", { text: price(service.from) })]),
        ]),
        el("a", { class: "link-btn", href: "#contact", dataset: { pickService: service.id } }, "Ask about this"),
      ]),
    ),
  );
  observeReveal(grid);
}

export function renderProcess(steps) {
  const list = $("[data-process]");
  if (!list) return;
  list.replaceChildren(
    ...steps.map((step, index) =>
      el("li", { class: "step reveal", style: `--i:${index}` }, [
        el("span", { class: "step-num", text: String(index + 1).padStart(2, "0") }),
        el("h3", { text: step.title }),
        el("p", { text: step.text }),
      ]),
    ),
  );
  observeReveal(list);
}

export function renderFaq(items) {
  const container = $("[data-faq]");
  if (!container) return;
  container.replaceChildren(
    ...items.map((item, index) =>
      el("details", { class: "faq-item reveal", name: "faq", open: index === 0 }, [
        el("summary", {}, [el("span", { text: item.q }), el("span", { class: "faq-icon", "aria-hidden": "true" })]),
        el("p", { text: item.a }),
      ]),
    ),
  );
  observeReveal(container);
}
