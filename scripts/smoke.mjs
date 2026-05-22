import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const html = readFileSync(resolve(root, "index.html"), "utf8");
const css = readFileSync(resolve(root, "styles.css"), "utf8");
const js = readFileSync(resolve(root, "src/app.js"), "utf8");

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

assert(html.includes('href="#main"'), "Missing skip link to main content.");
assert(html.includes('role="status" aria-live="polite"'), "Missing polite live status.");
assert(html.includes('role="tablist"'), "Missing tablist for output views.");
assert(html.includes('aria-label="Simulated service submit control"'), "Mock portal button must stay accessible.");
assert(css.includes("@media (max-width: 760px)"), "Missing mobile layout breakpoint.");
assert(!css.includes("letter-spacing: -"), "Negative letter spacing is not allowed.");
assert(js.includes("Language access"), "Agent data must include language-access checks.");
assert(js.includes("Cognitive load"), "Agent data must include cognitive-load checks.");
assert(js.includes("Trust and safety"), "Agent data must include trust/safety checks.");
assert(js.includes("GitLab issue"), "GitLab evidence package was not generated.");
assert(js.includes("Suggested diff preview"), "Patch preview is missing.");
assert(js.includes("Human reviewer must verify"), "Agent guardrails are missing.");
assert(js.includes("False-positive control"), "Self-review guardrails are missing.");
assert(html.includes("Replay trace"), "Journey replay trace is missing.");

console.log("AccessBridge smoke checks passed.");
