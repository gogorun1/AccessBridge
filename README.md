# AccessBridge

AccessBridge is an accessibility incident response agent for public-service
teams.

It treats inaccessible digital services as production incidents: the agent runs
critical user journeys, reproduces assistive-technology blockers, explains the
real-world impact, proposes code changes, and packages the proof needed for a
GitLab issue or merge request.

## Product thesis

Public services increasingly depend on online forms, portals, and appointment
flows. When those flows fail for screen reader users, keyboard-only users,
low-vision users, multilingual families, or mobile-only applicants, the harm is
not cosmetic. People can miss benefit deadlines, lose housing support, or fail
to book care.

AccessBridge focuses on the path from discovery to repair:

1. Run a high-stakes service journey as a specific user persona.
2. Detect blockers across accessibility, language, mobile, and cognitive-load
   dimensions.
3. Convert each blocker into a concrete repair plan.
4. Generate the GitLab-ready evidence package: issue, diff summary, tests, and
   before/after proof.

## Demo scenario

The current prototype uses a fictional public benefits portal, CityAid, and
simulates a rent-relief application journey. The agent identifies blockers that
would prevent a keyboard-only or screen-reader applicant from submitting income
documentation before a deadline.

## Local usage

This first version is a dependency-free static app.

```bash
npm test
npm run serve
```

Then open the printed local URL in a browser.

## Hackathon fit

For the Google Cloud Rapid Agent Hackathon, the strongest track fit is GitLab:
AccessBridge can use Gemini and Google Cloud for journey reasoning, while
GitLab is the action surface for issues, merge requests, CI evidence, and
reviewable accessibility fixes.

