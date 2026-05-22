const scenarios = {
  "rent-relief": {
    service: "CityAid rent relief",
    journey: "Income proof upload and deadline submission",
    severity: "Critical",
    confidence: "High",
    affected: "Keyboard-only and screen-reader applicants",
    harm:
      "Applicants can miss the rent-relief deadline because the upload failure is not recoverable without sighted mouse assistance.",
    portal: {
      title: "CityAid portal",
      service: "CityAid rent relief",
      steps: ["Profile", "Household", "Income proof", "Submit"],
      activeStep: 2,
      fieldLabel: "Income proof",
      auxButton: "Submit",
      primaryButton: "Continue",
      beforeMessage: "File type not accepted. Upload PDF, PNG, or JPG.",
      afterMessage: "Upload checked. Accepted formats are PDF, PNG, or JPG. Your progress is saved."
    },
    blockers: [
      {
        title: "Submit control has no meaningful accessible name",
        dimension: "Assistive technology",
        severity: "critical",
        evidence:
          "The journey stops after income proof upload because the service code exposes the submit control without a reliable name.",
        impact:
          "A screen-reader applicant cannot distinguish the file-submit action from the page-level continue action."
      },
      {
        title: "Upload error is not associated with the file input",
        dimension: "Form recovery",
        severity: "critical",
        evidence:
          "The visible error appears after an invalid file, but focus remains on the file picker and the error is not announced.",
        impact:
          "The applicant does not know why proof was rejected or what format would be accepted."
      },
      {
        title: "Deadline language is visually present but not operational",
        dimension: "Cognitive load",
        severity: "high",
        evidence:
          "The page warns about a deadline, yet the recovery step does not show time remaining or a safe save-and-return path.",
        impact:
          "Low-literacy and stressed applicants may abandon even when the fix is simple."
      }
    ],
    repairs: [
      {
        title: "Bind every action to a durable accessible name",
        target: "components/IncomeProofUpload.tsx",
        action:
          "Replace ambiguous submit controls with explicit button labels and visible text that match the accessible name.",
        acceptance:
          "Screen-reader output includes Upload income proof and Continue to review as separate controls."
      },
      {
        title: "Associate recovery copy with the failing input",
        target: "components/FileUploadField.tsx",
        action:
          "Connect the validation message with aria-describedby and move focus to the error summary after failed upload.",
        acceptance:
          "Keyboard replay announces accepted file types and returns focus to the file input."
      },
      {
        title: "Add deadline-safe fallback",
        target: "routes/rent-relief/income-proof.tsx",
        action:
          "Expose a save-and-return receipt and a phone fallback when upload recovery fails twice.",
        acceptance:
          "The journey never dead-ends; the applicant can preserve progress before the deadline."
      }
    ],
    trace: [
      "Loaded rent-relief flow and mapped the deadline-sensitive upload step.",
      "Replayed keyboard path from file picker to submit and found ambiguous action naming.",
      "Injected invalid-file recovery and confirmed the validation error was not announced.",
      "Escalated severity because the failure can block housing-support submission."
    ],
    patch: `diff --git a/components/IncomeProofUpload.tsx b/components/IncomeProofUpload.tsx
@@
- <button aria-label="" onClick={submitFile}>Submit</button>
+ <button onClick={submitFile}>Upload income proof</button>
@@
- <p className="error">{uploadError}</p>
+ <p id="income-proof-error" role="alert" className="error">{uploadError}</p>
+ <input aria-describedby={uploadError ? "income-proof-error" : undefined} />
@@
+ <SaveAndReturnReceipt deadline={rentReliefDeadline} />`
  },
  clinic: {
    service: "Community clinic",
    journey: "Appointment slot search and intake confirmation",
    severity: "High",
    confidence: "Medium",
    affected: "Mobile low-vision patients",
    harm:
      "Patients can fail to book care because appointment cards rely on small color-only status cues and unstable tap targets.",
    portal: {
      title: "CareConnect portal",
      service: "Community clinic",
      steps: ["Search", "Filter", "Intake", "Confirm"],
      activeStep: 1,
      fieldLabel: "Preferred appointment proof",
      auxButton: "Filter",
      primaryButton: "Book visit",
      beforeMessage: "Open slots are shown with color only and may shift after filtering.",
      afterMessage: "Slots now include text status, stable actions, and a confirmation summary."
    },
    blockers: [
      {
        title: "Slot availability is communicated by color only",
        dimension: "Low vision",
        severity: "high",
        evidence:
          "Open and unavailable slots use similar muted colors without text alternatives.",
        impact:
          "A low-vision patient may choose a blocked slot or assume no care is available."
      },
      {
        title: "Appointment cards shift after filter changes",
        dimension: "Motor accessibility",
        severity: "high",
        evidence:
          "The selected clinic filter changes card height and moves the confirm button under the user's finger.",
        impact:
          "A mobile-only patient can select the wrong provider or lose the selected slot."
      }
    ],
    repairs: [
      {
        title: "Add text status and stable card dimensions",
        target: "components/AppointmentSlot.tsx",
        action:
          "Use explicit Available, Waitlist, and Full labels with fixed action placement.",
        acceptance:
          "Mobile replay confirms the same slot remains selected after filters update."
      },
      {
        title: "Confirm by summary before booking",
        target: "routes/appointments/confirm.tsx",
        action:
          "Add an accessible summary region that restates date, clinic, language support, and transportation notes.",
        acceptance:
          "Keyboard and touch replay can review the final choice without layout shift."
      }
    ],
    trace: [
      "Loaded appointment search flow with mobile low-vision constraints.",
      "Compared available and unavailable slot affordances without color perception.",
      "Measured card stability after clinic and language filters changed.",
      "Escalated severity because slot loss can delay care."
    ],
    patch: `diff --git a/components/AppointmentSlot.tsx b/components/AppointmentSlot.tsx
@@
- <button className={slot.open ? "green" : "gray"}>{slot.time}</button>
+ <button className="slotButton" aria-describedby={statusId}>
+   <span>{slot.time}</span>
+   <span id={statusId}>{slot.open ? "Available" : "Full"}</span>
+ </button>
@@
+ <AppointmentSummary stableHeight selectedSlot={selectedSlot} />`
  },
  "benefits-appeal": {
    service: "Benefits appeal",
    journey: "Evidence upload, appeal statement, and receipt",
    severity: "Critical",
    confidence: "High",
    affected: "Multilingual applicants and screen-reader users",
    harm:
      "Applicants can lose appeal rights because translated instructions diverge from the English validation rules.",
    portal: {
      title: "AppealPath portal",
      service: "Benefits appeal",
      steps: ["Notice", "Evidence", "Statement", "Receipt"],
      activeStep: 1,
      fieldLabel: "Appeal evidence",
      auxButton: "Upload",
      primaryButton: "Submit appeal",
      beforeMessage: "Translated instructions omit one required document and the receipt is temporary.",
      afterMessage: "Evidence rules match every locale and the receipt remains available after submission."
    },
    blockers: [
      {
        title: "Translated instructions omit evidence requirements",
        dimension: "Language access",
        severity: "critical",
        evidence:
          "Spanish copy asks for a letter, while validation requires a photo ID and benefit notice.",
        impact:
          "A multilingual applicant follows the page correctly but still receives a blocking error."
      },
      {
        title: "Receipt is visual-only after final submission",
        dimension: "Trust and safety",
        severity: "high",
        evidence:
          "The confirmation number appears in a toast and disappears before it is copied or announced.",
        impact:
          "The applicant cannot prove the appeal was submitted before the cutoff."
      }
    ],
    repairs: [
      {
        title: "Version translated instructions with validation rules",
        target: "content/appeals/evidenceRequirements.json",
        action:
          "Create a single source of truth for required evidence and render it in every supported language.",
        acceptance:
          "Locale replay verifies Spanish, Vietnamese, and English show the same required documents."
      },
      {
        title: "Persist submission receipt",
        target: "components/AppealReceipt.tsx",
        action:
          "Render confirmation number as a page-level heading, announce it, and send a printable receipt.",
        acceptance:
          "Screen-reader replay can navigate back to the receipt after submission."
      }
    ],
    trace: [
      "Loaded denial appeal flow across English and translated instruction sets.",
      "Compared visible evidence requirements against the validation contract.",
      "Submitted final step and checked whether receipt proof remained accessible.",
      "Escalated severity because appeal rights can expire without recoverable proof."
    ],
    patch: `diff --git a/content/appeals/evidenceRequirements.json b/content/appeals/evidenceRequirements.json
@@
+ {
+   "required": ["benefit_notice", "photo_id"],
+   "locales": ["en", "es", "vi"],
+   "sourceOfTruth": "appeal-validation-contract"
+ }
diff --git a/components/AppealReceipt.tsx b/components/AppealReceipt.tsx
@@
- <Toast>{confirmationNumber}</Toast>
+ <h1 tabIndex="-1">Appeal submitted: {confirmationNumber}</h1>
+ <PrintableReceipt confirmationNumber={confirmationNumber} />`
  }
};

const personaNotes = {
  "keyboard-screenreader":
    "Replay uses keyboard-only navigation, focus order checks, accessible names, error announcements, and receipt recovery.",
  "low-vision-mobile":
    "Replay uses mobile viewport constraints, color independence, tap target stability, zoom tolerance, and layout-shift checks.",
  multilingual:
    "Replay compares translated instructions with validation rules, fallback language, interpreter handoff, and receipt clarity."
};

const matrixTemplate = [
  {
    title: "Assistive tech",
    before: "fail",
    after: "pass",
    detail: "Accessible names, announcements, and focus movement are checked."
  },
  {
    title: "Keyboard path",
    before: "fail",
    after: "pass",
    detail: "Every essential action must be reachable without a mouse."
  },
  {
    title: "Mobile pressure",
    before: "review",
    after: "pass",
    detail: "Layout, tap targets, upload fallback, and deadline context are reviewed."
  },
  {
    title: "Language access",
    before: "review",
    after: "review",
    detail: "Translated copy is compared against validation and policy requirements."
  },
  {
    title: "Proof package",
    before: "fail",
    after: "pass",
    detail: "The incident must produce a GitLab-ready issue, MR plan, and tests."
  }
];

const critiqueTemplate = [
  {
    title: "False-positive control",
    risk:
      "Automated analysis can overstate severity when a code pattern looks inaccessible but live assistive-technology behavior is acceptable.",
    response:
      "The GitLab package labels agent findings as reviewable evidence and requires human confirmation before merge."
  },
  {
    title: "Policy and translation drift",
    risk:
      "The agent can repair UI mechanics while missing that translated instructions or policy rules are wrong.",
    response:
      "Language-access cases stay in review until a policy owner verifies the content source of truth."
  },
  {
    title: "Fallback path quality",
    risk:
      "Adding a phone number can become a fake solution if staffing, hours, or interpreter coverage are unavailable.",
    response:
      "Fallbacks are treated as testable service paths with their own acceptance checks."
  },
  {
    title: "Privacy of vulnerable users",
    risk:
      "Incident traces may include sensitive disability, housing, medical, or immigration context.",
    response:
      "The package uses synthetic personas; real user evidence must be redacted before GitLab export."
  }
];

const state = {
  selectedJourney: "rent-relief",
  selectedPersona: "keyboard-screenreader",
  hasRun: false,
  repaired: false
};

const els = {
  statusText: document.querySelector("#statusText"),
  runAssessment: document.querySelector("#runAssessment"),
  resetAssessment: document.querySelector("#resetAssessment"),
  incidentSummary: document.querySelector("#incidentSummary"),
  findingsList: document.querySelector("#findingsList"),
  repairPlan: document.querySelector("#repairPlan"),
  gitlabPackage: document.querySelector("#gitlabPackage"),
  applyRepair: document.querySelector("#applyRepair"),
  evidenceMatrix: document.querySelector("#evidenceMatrix"),
  traceList: document.querySelector("#traceList"),
  critiquePlan: document.querySelector("#critiquePlan"),
  previewTitle: document.querySelector("#previewTitle"),
  portalFrame: document.querySelector("#portalFrame"),
  portalServiceName: document.querySelector("#portalServiceName"),
  portalSteps: document.querySelector("#portalSteps"),
  portalMode: document.querySelector("#portalMode"),
  mockFieldLabel: document.querySelector("#mockFieldLabel"),
  mockAuxButton: document.querySelector("#mockAuxButton"),
  portalSubmit: document.querySelector("#portalSubmit"),
  formError: document.querySelector("#formError")
};

function scenario() {
  return scenarios[state.selectedJourney];
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function setStatus(message) {
  els.statusText.textContent = message;
}

function selectedRadio(name) {
  return document.querySelector(`input[name="${name}"]:checked`)?.value;
}

function syncSelections() {
  state.selectedJourney = selectedRadio("journey") || state.selectedJourney;
  state.selectedPersona = selectedRadio("persona") || state.selectedPersona;
}

function renderSummary() {
  const item = scenario();
  els.incidentSummary.innerHTML = `
    <div class="summary-grid">
      <div class="metric">
        <span>Severity</span>
        <strong>${escapeHtml(item.severity)}</strong>
      </div>
      <div class="metric">
        <span>Affected users</span>
        <strong>${escapeHtml(item.affected)}</strong>
      </div>
      <div class="metric">
        <span>Confidence</span>
        <strong>${escapeHtml(item.confidence)}</strong>
      </div>
    </div>
    <p class="summary-copy">${escapeHtml(item.harm)}</p>
  `;
}

function renderFindings() {
  els.findingsList.innerHTML = scenario()
    .blockers.map(
      (blocker) => `
        <article class="finding">
          <header>
            <h3>${escapeHtml(blocker.title)}</h3>
            <span class="pill ${escapeHtml(blocker.severity)}">${escapeHtml(blocker.dimension)}</span>
          </header>
          <p><strong>Evidence:</strong> ${escapeHtml(blocker.evidence)}</p>
          <p><strong>Impact:</strong> ${escapeHtml(blocker.impact)}</p>
        </article>
      `
    )
    .join("");
}

function renderRepairPlan() {
  els.repairPlan.innerHTML = scenario()
    .repairs.map(
      (repair, index) => `
        <article class="repair-step">
          <header>
            <h3>${index + 1}. ${escapeHtml(repair.title)}</h3>
            <span class="pill">${escapeHtml(repair.target)}</span>
          </header>
          <p><strong>Change:</strong> ${escapeHtml(repair.action)}</p>
          <p><strong>Acceptance:</strong> ${escapeHtml(repair.acceptance)}</p>
        </article>
      `
    )
    .join("");
  els.repairPlan.insertAdjacentHTML(
    "beforeend",
    `<article class="patch-preview">
      <h3>Suggested patch preview</h3>
      <pre tabindex="0">${escapeHtml(scenario().patch)}</pre>
    </article>`
  );
  els.applyRepair.disabled = false;
}

function renderGitLabPackage() {
  const item = scenario();
  const blockerList = item.blockers
    .map((blocker) => `- [${blocker.severity.toUpperCase()}] ${blocker.title}: ${blocker.impact}`)
    .join("\n");
  const repairList = item.repairs
    .map((repair) => `- ${repair.target}: ${repair.action}`)
    .join("\n");
  const acceptanceList = item.repairs
    .map((repair) => `- ${repair.acceptance}`)
    .join("\n");

  els.gitlabPackage.textContent = `# GitLab issue
Title: Accessibility incident blocks ${item.service} - ${item.journey}
Labels: accessibility, public-service, severity::${item.severity.toLowerCase()}, agent-generated

## Impact
${item.harm}

## Persona replay
${personaNotes[state.selectedPersona]}

## Findings
${blockerList}

# Merge request plan
Branch: accessbridge/${state.selectedJourney}-repair
MR title: Repair critical ${item.service} accessibility blockers

## Proposed changes
${repairList}

## Suggested diff preview
\`\`\`diff
${item.patch}
\`\`\`

## Acceptance checks
${acceptanceList}

## Agent guardrails
- Human reviewer must verify policy copy and translated language.
- Agent must not certify legal compliance.
- Any fallback phone or paper path must be tested as part of the service journey.`;
}

function renderTrace() {
  els.traceList.innerHTML = scenario()
    .trace.map((step) => `<li>${escapeHtml(step)}</li>`)
    .join("");
}

function renderCritiquePlan() {
  els.critiquePlan.innerHTML = critiqueTemplate
    .map(
      (item) => `
        <article class="critique-item">
          <header>
            <h3>${escapeHtml(item.title)}</h3>
            <span class="pill high">Guardrail</span>
          </header>
          <p><strong>Risk:</strong> ${escapeHtml(item.risk)}</p>
          <p><strong>Response:</strong> ${escapeHtml(item.response)}</p>
        </article>
      `
    )
    .join("");
}

function renderEvidenceMatrix() {
  const statusKey = state.repaired ? "after" : "before";
  els.evidenceMatrix.innerHTML = matrixTemplate
    .map(
      (item) => `
        <div class="matrix-item" role="listitem" data-status="${item[statusKey]}">
          <strong>${escapeHtml(item.title)}: ${escapeHtml(item[statusKey])}</strong>
          <p>${escapeHtml(item.detail)}</p>
        </div>
      `
    )
    .join("");
}

function renderPortalPreview() {
  const portal = scenario().portal;
  els.previewTitle.textContent = portal.title;
  els.portalServiceName.textContent = portal.service;
  els.mockFieldLabel.textContent = portal.fieldLabel;
  els.mockAuxButton.textContent = portal.auxButton;
  els.portalSubmit.textContent = portal.primaryButton;
  els.portalSteps.innerHTML = portal.steps
    .map((step, index) => {
      const className =
        index < portal.activeStep ? "done" : index === portal.activeStep ? "active" : "";
      return `<span class="${className}">${escapeHtml(step)}</span>`;
    })
    .join("");
}

function resetPortal() {
  state.repaired = false;
  renderPortalPreview();
  els.portalFrame.dataset.state = "before";
  els.portalMode.textContent = "Before repair";
  els.formError.textContent = scenario().portal.beforeMessage;
  renderEvidenceMatrix();
}

function renderRunResults() {
  state.hasRun = true;
  resetPortal();
  renderSummary();
  renderFindings();
  renderRepairPlan();
  renderGitLabPackage();
  renderTrace();
  renderCritiquePlan();
}

async function runAssessment() {
  syncSelections();
  els.runAssessment.disabled = true;
  setStatus("Replaying critical journey");
  await new Promise((resolve) => setTimeout(resolve, 260));
  setStatus("Evaluating accessibility and social-impact risk");
  await new Promise((resolve) => setTimeout(resolve, 260));
  renderRunResults();
  setStatus("Incident package ready for review");
  els.runAssessment.disabled = false;
}

function resetAssessment() {
  state.hasRun = false;
  state.repaired = false;
  els.incidentSummary.innerHTML =
    '<p class="empty-state">Run an assessment to generate an incident brief.</p>';
  els.findingsList.innerHTML = "";
  els.repairPlan.innerHTML = "";
  els.gitlabPackage.textContent = "No package generated yet.";
  els.traceList.innerHTML = "<li>Waiting for assessment run.</li>";
  els.critiquePlan.innerHTML = "";
  els.applyRepair.disabled = true;
  resetPortal();
  setStatus("Ready to run journey assessment");
}

function applyRepairPreview() {
  if (!state.hasRun) {
    return;
  }

  state.repaired = true;
  els.portalFrame.dataset.state = "after";
  els.portalMode.textContent = "After repair";
  els.formError.textContent = scenario().portal.afterMessage;
  renderEvidenceMatrix();
  setStatus("Repaired journey preview passes core gates");
}

function activateTab(tab) {
  document.querySelectorAll('[role="tab"]').forEach((button) => {
    const selected = button === tab;
    button.setAttribute("aria-selected", String(selected));
    const panel = document.querySelector(`#${button.getAttribute("aria-controls")}`);
    if (panel) {
      panel.hidden = !selected;
    }
  });
}

function bindTabs() {
  document.querySelectorAll('[role="tab"]').forEach((tab) => {
    tab.addEventListener("click", () => activateTab(tab));
    tab.addEventListener("keydown", (event) => {
      if (!["ArrowRight", "ArrowLeft"].includes(event.key)) {
        return;
      }
      const tabs = [...document.querySelectorAll('[role="tab"]')];
      const offset = event.key === "ArrowRight" ? 1 : -1;
      const next = tabs[(tabs.indexOf(tab) + offset + tabs.length) % tabs.length];
      next.focus();
      activateTab(next);
    });
  });
}

function init() {
  renderPortalPreview();
  renderEvidenceMatrix();
  bindTabs();
  els.runAssessment.addEventListener("click", runAssessment);
  els.resetAssessment.addEventListener("click", resetAssessment);
  els.applyRepair.addEventListener("click", applyRepairPreview);

  document.querySelectorAll('input[name="journey"], input[name="persona"]').forEach((input) => {
    input.addEventListener("change", () => {
      syncSelections();
      resetAssessment();
    });
  });
}

init();
