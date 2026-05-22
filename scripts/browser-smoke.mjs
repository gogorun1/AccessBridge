import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { spawn } from "node:child_process";
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "playwright";

const root = resolve(import.meta.dirname, "..");
const port = 5320;
const url = `http://127.0.0.1:${port}`;
const screenshotDir = resolve(root, ".artifacts", "screenshots");

function wait(ms) {
  return new Promise((resolveWait) => setTimeout(resolveWait, ms));
}

async function waitForServer() {
  for (let i = 0; i < 40; i += 1) {
    try {
      const response = await fetch(url);
      if (response.ok) {
        return;
      }
    } catch {
      await wait(120);
    }
  }

  throw new Error("Local test server did not start.");
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

async function runViewport(browser, name, viewport) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  const errors = [];
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });
  page.on("pageerror", (error) => {
    errors.push(error.message);
  });

  await page.goto(url, { waitUntil: "networkidle" });
  assert(await page.getByRole("heading", { name: "AccessBridge" }).isVisible(), "App header missing.");

  const journeys = [
    { value: "rent-relief", portal: "CityAid portal" },
    { value: "clinic", portal: "CareConnect portal" },
    { value: "benefits-appeal", portal: "AppealPath portal" }
  ];

  for (const journey of journeys) {
    await page.locator(`input[name="journey"][value="${journey.value}"]`).check();
    await page.getByText(journey.portal).waitFor();
    await page.getByRole("button", { name: "Run assessment" }).click();
    await page.getByText("Incident package ready for review").waitFor();
  }

  await page.getByRole("tab", { name: "Repair" }).click();
  await page.getByText("Suggested patch preview").waitFor();
  await page.getByRole("button", { name: "Preview repaired flow" }).click();
  await page.getByText("Repaired journey preview passes core gates").waitFor();

  await page.getByRole("tab", { name: "GitLab" }).click();
  const packageText = await page.locator("#gitlabPackage").innerText();
  assert(packageText.includes("GitLab issue"), "GitLab package is missing issue content.");
  assert(packageText.includes("Agent guardrails"), "GitLab package is missing guardrails.");

  await page.getByRole("tab", { name: "Review" }).click();
  await page.getByText("False-positive control").waitFor();
  assert(errors.length === 0, `Browser errors in ${name}: ${errors.join(" | ")}`);

  const axe = await new AxeBuilder({ page }).analyze();
  const serious = axe.violations.filter((violation) =>
    ["serious", "critical"].includes(violation.impact || "")
  );
  assert(
    serious.length === 0,
    `Axe found serious accessibility issues in ${name}: ${serious
      .map((violation) => {
        const targets = violation.nodes
          .slice(0, 3)
          .map((node) => node.target.join(" "))
          .join("; ");
        return `${violation.id} (${targets})`;
      })
      .join(", ")}`
  );

  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({
    path: resolve(screenshotDir, `${name}.png`),
    fullPage: true
  });
  await context.close();
}

mkdirSync(screenshotDir, { recursive: true });

const server = spawn("python3", ["-m", "http.server", String(port)], {
  cwd: root,
  stdio: "ignore"
});

try {
  await waitForServer();
  const browser = await chromium.launch();
  try {
    await runViewport(browser, "desktop", { width: 1440, height: 980 });
    await runViewport(browser, "mobile", { width: 390, height: 844 });
  } finally {
    await browser.close();
  }
} finally {
  server.kill();
}

console.log("AccessBridge browser checks passed.");
