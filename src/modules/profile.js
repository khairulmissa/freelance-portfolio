import { $, $$ } from "./dom.js";
import { toast } from "./toast.js";

export function bindProfile(profile) {
  $$("[data-profile]").forEach((node) => (node.textContent = profile[node.dataset.profile] ?? ""));

  const links = {
    email: { href: `mailto:${profile.email}`, text: profile.email },
    whatsapp: { href: `https://wa.me/${profile.whatsapp}`, text: profile.whatsappLabel },
    linkedin: { href: profile.linkedin },
    github: { href: profile.github },
  };

  $$("[data-profile-link]").forEach((node) => {
    const link = links[node.dataset.profileLink];
    if (!link) return;
    node.href = link.href;
    if (link.text) node.textContent = link.text;
  });

  $("[data-copy-email]")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      toast("Email copied");
    } catch {
      toast(profile.email);
    }
  });

  $$("[data-year]").forEach((node) => (node.textContent = new Date().getFullYear()));
}
