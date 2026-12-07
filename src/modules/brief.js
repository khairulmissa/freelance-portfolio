import { $, $$ } from "./dom.js";
import { toast } from "./toast.js";

function validate(form) {
  let firstInvalid = null;
  $$("[required]", form).forEach((field) => {
    const empty = !field.value.trim();
    field.closest(".field")?.classList.toggle("is-invalid", empty);
    field.setAttribute("aria-invalid", String(empty));
    if (empty && !firstInvalid) firstInvalid = field;
  });
  firstInvalid?.focus();
  return !firstInvalid;
}

function summary(form) {
  const data = new FormData(form);
  return [
    `Hi Khairul, I'm ${data.get("name") || "interested in working with you"}.`,
    data.get("service") && `Project type: ${data.get("service")}`,
    data.get("budget") && `Budget: ${data.get("budget")}`,
    data.get("timeline") && `Timeline: ${data.get("timeline")}`,
    data.get("message") && `\n${data.get("message")}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function initBrief({ profile }) {
  const form = $("[data-brief]");
  if (!form) return;
  const status = $("[data-form-status]", form);
  const submit = $('button[type="submit"]', form);

  document.addEventListener("click", (event) => {
    const link = event.target.closest("[data-pick-service]");
    if (!link) return;
    const input = $(`input[data-service-id="${link.dataset.pickService}"]`, form);
    if (input) input.checked = true;
  });

  form.addEventListener("input", (event) => {
    const field = event.target.closest(".field");
    if (field?.classList.contains("is-invalid") && event.target.value.trim()) {
      field.classList.remove("is-invalid");
      event.target.setAttribute("aria-invalid", "false");
    }
  });

  $("[data-whatsapp-brief]", form).addEventListener("click", () => {
    const url = `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(summary(form))}`;
    window.open(url, "_blank", "noopener");
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    status.textContent = "";
    if (!validate(form)) {
      status.textContent = "Please fill in the highlighted fields.";
      return;
    }

    if (import.meta.env.DEV) {
      status.textContent = "Form sending works once the site is live on Netlify. WhatsApp works now.";
      return;
    }

    submit.disabled = true;
    submit.textContent = "Sending…";
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString(),
      });
      if (!response.ok) throw new Error(response.statusText);
      form.reset();
      form.classList.add("is-sent");
      status.textContent = "Thanks, your brief is in. I’ll reply within one working day.";
      toast("Brief sent");
    } catch {
      status.textContent = `That didn’t go through. Email me at ${profile.email} or use WhatsApp.`;
    } finally {
      submit.disabled = false;
      submit.textContent = "Send brief";
    }
  });
}
