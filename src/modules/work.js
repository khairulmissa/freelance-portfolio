import { $, $$, el, reducedMotion } from "./dom.js";
import { observeReveal } from "./reveal.js";
import { asset } from "./asset.js";

const arrow = () => {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = '<path d="M5 12h14M13 6l6 6-6 6" />';
  return svg;
};

export function cover(project, className) {
  if (project.cover) {
    return el("img", { class: className, src: asset(project.cover), alt: "", loading: "lazy", decoding: "async" });
  }
  return el("span", { class: `${className} monogram`, "aria-hidden": "true" }, project.monogram);
}

function renderFilters(container, categories, projects, onChange) {
  const counts = projects.reduce((acc, project) => {
    acc[project.category] = (acc[project.category] ?? 0) + 1;
    return acc;
  }, {});

  categories
    .filter((category) => category.id === "all" || counts[category.id])
    .forEach((category, index) => {
      const count = category.id === "all" ? projects.length : counts[category.id];
      container.append(
        el(
          "button",
          {
            type: "button",
            class: "filter",
            "aria-pressed": String(index === 0),
            dataset: { filter: category.id },
            onClick: (event) => onChange(event.currentTarget),
          },
          [category.label, el("sup", { text: count })],
        ),
      );
    });
}

function renderList(list, projects) {
  projects.forEach((project, index) => {
    const row = el(
      "button",
      {
        type: "button",
        class: "project-row",
        dataset: { openProject: project.id },
        "aria-haspopup": "dialog",
      },
      [
        el("span", { class: "project-num", text: String(index + 1).padStart(2, "0") }),
        cover(project, "project-thumb"),
        el("span", { class: "project-main" }, [
          el("span", { class: "project-title", text: project.title }),
          el("span", { class: "project-line", text: project.line }),
        ]),
        el("span", { class: "project-meta" }, [
          el("span", { text: project.kind }),
          el("span", { text: project.year }),
        ]),
        el("span", { class: "project-arrow" }, arrow()),
      ],
    );
    list.append(el("li", { class: "project reveal", dataset: { category: project.category, id: project.id } }, row));
  });
}

function initPreview(list, projects) {
  const preview = $("[data-preview]");
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!preview || !canHover) return;

  const byId = Object.fromEntries(projects.map((project) => [project.id, project]));
  const target = { x: 0, y: 0 };
  const current = { x: 0, y: 0 };
  let frame = null;
  let activeId = null;

  const render = () => {
    const ease = reducedMotion() ? 1 : 0.18;
    current.x += (target.x - current.x) * ease;
    current.y += (target.y - current.y) * ease;
    preview.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`;
    frame = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.4 ? requestAnimationFrame(render) : null;
  };

  const move = (event) => {
    target.x = event.clientX + 24;
    target.y = event.clientY - 110;
    if (!frame) frame = requestAnimationFrame(render);
  };

  list.addEventListener("pointerover", (event) => {
    const item = event.target.closest(".project");
    if (!item || item.dataset.id === activeId) return;
    activeId = item.dataset.id;
    const project = byId[activeId];
    preview.replaceChildren(cover(project, "preview-media"));
    if (!preview.classList.contains("is-active")) {
      current.x = target.x = event.clientX + 24;
      current.y = target.y = event.clientY - 110;
    }
    preview.classList.add("is-active");
  });

  list.addEventListener("pointermove", move);
  list.addEventListener("pointerleave", () => {
    activeId = null;
    preview.classList.remove("is-active");
  });
}

export function initWork({ categories, projects }) {
  const filters = $("[data-filters]");
  const list = $("[data-projects]");
  if (!filters || !list) return;

  renderList(list, projects);

  const apply = (button) => {
    const filter = button.dataset.filter;
    const update = () => {
      $$(".filter", filters).forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      $$(".project", list).forEach((item) => {
        item.hidden = filter !== "all" && item.dataset.category !== filter;
      });
    };
    if (document.startViewTransition && !reducedMotion()) document.startViewTransition(update);
    else update();
  };

  renderFilters(filters, categories, projects, apply);
  initPreview(list, projects);
  observeReveal(list);
}
