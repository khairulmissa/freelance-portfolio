import { $, $$ } from "./dom.js";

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

function compose(form) {
  const data = new FormData(form);
  const lines = [
    `Hi Khairulmissa, I'm ${data.get("name")}.`,
    "",
    data.get("service") && `Project type: ${data.get("service")}`,
    data.get("budget") && `Budget: ${data.get("budget")}`,
    data.get("timeline") && `Timeline: ${data.get("timeline")}`,
    `Reply to: ${data.get("reply_to")}`,
    "",
    data.get("message"),
  ];
  return {
    subject: `Project brief from ${data.get("name")}`,
    body: lines.filter((line) => line !== null && line !== false).join("\n"),
  };
}

export function initBrief({ profile }) {
  const form = $("[data-brief]");
  if (!form) return;
  const status = $("[data-form-status]", form);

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

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";
    if (!validate(form)) {
      status.textContent = "Please fill in the highlighted fields.";
      return;
    }

    const { subject, body } = compose(form);
    const channel = event.submitter?.dataset.send ?? "whatsapp";

    if (channel === "email") {
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      status.textContent = `Your email app should open with the brief filled in. If not, write to ${profile.email}.`;
    } else {
      window.open(`https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
      status.textContent = "WhatsApp should open with the brief filled in. Just press send.";
    }
  });
}
