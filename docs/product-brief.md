# AccessBridge Product Brief

## Audience

AccessBridge is built for small public-service product teams, civic-tech
vendors, nonprofits, and local agencies that operate essential digital services
without dedicated accessibility staff.

## Core user problem

Accessibility defects are often filed as low-priority compliance work. For
essential services, they are operational failures. If a rent-relief form cannot
be submitted with a keyboard, the affected applicant does not experience a
"WCAG violation"; they experience a blocked path to housing support.

## Design principles

- Lead with the affected journey, not a checklist.
- Explain human impact before technical labels.
- Make every recommendation reviewable by engineers.
- Prefer verifiable fixes over broad audits.
- Keep the agent accountable with traces, tests, and audit history.

## MVP scope

The MVP supports a single fictional service journey:

- Service: CityAid rent relief application.
- Persona: keyboard-only applicant using assistive technology.
- Goal: upload income proof and submit before a deadline.
- Outputs: incident summary, blocker list, repair plan, GitLab MR package,
  before/after acceptance checks.

## Evaluation criteria

The product should feel credible if it satisfies the following:

- A nontechnical stakeholder understands the harm in under 20 seconds.
- An engineer can see exactly what to fix.
- The agent output includes evidence, not only advice.
- The UI itself is keyboard-accessible, responsive, and readable.
- Edge cases are visible: multilingual applicants, mobile constraints,
  deadline pressure, low literacy, and assistive technology support.

## Out of scope for MVP

- Real GitLab authentication.
- Real Google Cloud or Gemini calls.
- Live screen-reader automation.
- Legal or formal WCAG certification.

The prototype should make these seams explicit so the next integration step is
obvious rather than misleading.

