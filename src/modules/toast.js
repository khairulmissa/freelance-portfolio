import { $ } from "./dom.js";

let timer;

export function toast(message) {
  const node = $("[data-toast]");
  node.textContent = message;
  node.classList.add("is-shown");
  clearTimeout(timer);
  timer = setTimeout(() => node.classList.remove("is-shown"), 2600);
}
