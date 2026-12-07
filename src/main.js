import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/layout.css";
import "./styles/sections.css";
import "./styles/case-study.css";

import { profile } from "./data/profile.js";
import { categories, projects } from "./data/projects.js";
import { services } from "./data/services.js";
import { process } from "./data/process.js";
import { faq } from "./data/faq.js";

import { initTheme } from "./modules/theme.js";
import { initNav } from "./modules/nav.js";
import { initClock } from "./modules/clock.js";
import { bindProfile } from "./modules/profile.js";
import { initWork } from "./modules/work.js";
import { initCaseStudies } from "./modules/case-study.js";
import { renderServices, renderProcess, renderFaq } from "./modules/content.js";
import { initBrief } from "./modules/brief.js";
import { observeReveal } from "./modules/reveal.js";

initTheme();
initNav();
bindProfile(profile);
initClock(profile.timezone);
initWork({ categories, projects });
renderServices(services);
renderProcess(process);
renderFaq(faq);
initBrief({ profile });
initCaseStudies(projects);
observeReveal();
