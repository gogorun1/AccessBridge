# AccessBridge Evaluation Log

## Loop 1: Product slice

Decision: Build the first demo around a public benefits journey rather than a
generic WCAG scanner.

Critique: A scanner framing is too familiar and too shallow for social impact.

Rewrite: Position the app as accessibility incident response: reproduce a
blocked journey, explain harm, produce GitLab evidence, and preview a repair.

## Loop 2: Product self-accessibility

Decision: Simulate inaccessible service behavior without making the
AccessBridge UI itself inaccessible.

Critique: A product about accessibility cannot ship a deliberately broken
button in its own interface.

Rewrite: Keep the mock service controls accessible and store the defect in the
agent evidence model.

## Loop 3: Browser evidence

Decision: Add Playwright and axe-based browser tests.

Critique: Static tests cannot prove the demo path, mobile layout, or color
contrast.

Rewrite: The test now launches the app, runs all three service journeys, checks
desktop and mobile viewports, scans for serious axe violations, captures
screenshots, and fails on console errors.

## Loop 4: Scenario credibility

Decision: Data-drive the service preview for rent relief, clinic access, and
benefits appeal.

Critique: The first version changed findings but kept the preview fixed to
CityAid, which made non-default scenarios feel fake.

Rewrite: Every journey now owns its portal name, flow steps, active step,
field label, failure message, repair message, trace, blockers, and fixes.

## Current risks

- The prototype still uses static scenario data rather than a real Gemini
  planner or GitLab MCP integration.
- The repaired-flow preview demonstrates the outcome but does not apply a real
  source-code patch.
- The mock service is intentionally compact; a production version needs deeper
  browser replay against realistic forms, PDFs, language switching, captcha,
  auth timeouts, and document upload failures.

## Next highest-value iteration

Build a real repository fixture with an intentionally broken form component,
then let the agent generate a patch and a GitLab-style diff preview from the
same data model used in the UI.

