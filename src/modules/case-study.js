import { $, el } from "./dom.js";
import { asset } from "./asset.js";

const HASH_PREFIX = "#work/";

function gallery(project) {
  if (!project.images.length) {
    return el("div", { class: "case-cover" }, [
      el("span", { class: "monogram", "aria-hidden": "true", text: project.monogram }),
      el("p", { text: "Screenshots available on request." }),
    ]);
  }
  return el(
    "div",
    { class: `case-gallery count-${project.images.length}` },
    project.images.map((image) =>
      el("figure", { class: image.wide ? "is-wide" : null }, [
        el("img", { src: asset(image.src), alt: image.alt, loading: "lazy", decoding: "async" }),
      ]),
    ),
  );
}

function body(project, index, total, neighbours) {
  return [
    el("header", { class: "case-head" }, [
      el("p", { class: "case-kicker" }, [
        el("span", { text: `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}` }),
        el("span", { text: `${project.kind} · ${project.year}` }),
      ]),
      el("h2", { id: "case-title", class: "case-title", text: project.title }),
      el("p", { class: "case-client", text: project.client }),
      el("button", { type: "button", class: "case-close", "aria-label": "Close case study", dataset: { closeCase: "" } }, "Close"),
    ]),
    gallery(project),
    el("div", { class: "case-grid" }, [
      el("section", { class: "case-block" }, [el("h3", { text: "The problem" }), el("p", { text: project.problem })]),
      el("section", { class: "case-block" }, [
        el("h3", { text: "What I built" }),
        el("ul", { class: "case-list" }, project.built.map((item) => el("li", { text: item }))),
      ]),
      el("section", { class: "case-block" }, [el("h3", { text: "Outcome" }), el("p", { text: project.outcome })]),
      el("section", { class: "case-block" }, [
        el("h3", { text: "Stack" }),
        el("ul", { class: "chips" }, project.stack.map((item) => el("li", { text: item }))),
      ]),
    ]),
    el("footer", { class: "case-foot" }, [
      el(
        "div",
        { class: "case-links" },
        project.links.map((link) =>
          el("a", { class: "btn btn-line", href: link.href, target: "_blank", rel: "noopener" }, `${link.label} ↗`),
        ),
      ),
      el("nav", { class: "case-nav", "aria-label": "Other projects" }, [
        el("button", { type: "button", class: "link-btn", dataset: { openProject: neighbours.prev.id } }, `← ${neighbours.prev.title}`),
        el("button", { type: "button", class: "link-btn", dataset: { openProject: neighbours.next.id } }, `${neighbours.next.title} →`),
      ]),
    ]),
  ];
}

export function initCaseStudies(projects) {
  const dialog = $("[data-case]");
  const container = $("[data-case-body]");
  if (!dialog || !container) return;

  let returnFocus = null;
  let pushedEntry = false;
  let closingFromHistory = false;

  const open = (id, { fromHistory = false } = {}) => {
    const index = projects.findIndex((project) => project.id === id);
    if (index === -1) return;
    const project = projects[index];
    const neighbours = {
      prev: projects[(index - 1 + projects.length) % projects.length],
      next: projects[(index + 1) % projects.length],
    };
    const wasOpen = dialog.open;

    container.replaceChildren(...body(project, index, projects.length, neighbours));
    dialog.scrollTop = 0;

    if (!wasOpen) {
      returnFocus = document.activeElement;
      dialog.showModal();
      document.documentElement.classList.add("has-dialog");
    }
    $(".case-close", container).focus();

    if (fromHistory) return;
    const hash = `${HASH_PREFIX}${id}`;
    if (wasOpen) {
      history.replaceState(null, "", hash);
    } else {
      history.pushState(null, "", hash);
      pushedEntry = true;
    }
  };

  const close = ({ fromHistory = false } = {}) => {
    if (!dialog.open) return;
    closingFromHistory = fromHistory;
    dialog.close();
  };

  dialog.addEventListener("close", () => {
    document.documentElement.classList.remove("has-dialog");
    if (!closingFromHistory && location.hash.startsWith(HASH_PREFIX)) {
      if (pushedEntry) history.back();
      else history.replaceState(null, "", "#work");
    }
    pushedEntry = false;
    closingFromHistory = false;
    returnFocus?.focus({ preventScroll: true });
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target.closest("[data-close-case]")) close();
  });

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-project]");
    if (trigger) open(trigger.dataset.openProject);
  });

  const syncFromHash = () => {
    if (location.hash.startsWith(HASH_PREFIX)) open(location.hash.slice(HASH_PREFIX.length), { fromHistory: true });
    else close({ fromHistory: true });
  };

  window.addEventListener("popstate", syncFromHash);
  syncFromHash();
}
