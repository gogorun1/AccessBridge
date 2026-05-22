# AccessBridge Architecture

## Runtime concept

AccessBridge is designed as a journey-first accessibility agent:

1. The user selects a public-service journey and an affected persona.
2. A Gemini-powered planner decomposes the journey into observable checkpoints.
3. Browser automation replays the flow with keyboard, viewport, language, and
   form-recovery constraints.
4. The agent classifies blockers by social impact, not only technical rule.
5. GitLab MCP creates the issue, merge-request plan, code diff, and CI evidence.

## Google Cloud fit

- Gemini: classify journey blockers, explain impact, draft repair plans, and
  produce reviewer-safe GitLab package text.
- Cloud Run: host the agent service and browser-replay worker.
- Firestore or AlloyDB: store synthetic journey definitions, evidence summaries,
  and redaction-safe replay history.
- Cloud Storage: store screenshots, traces, and before/after proof.
- IAM: separate read-only journey replay from merge-request creation.

## GitLab track fit

GitLab is the action surface:

- Issues capture the public-service incident.
- Merge requests contain the proposed accessibility repair.
- Pipelines run generated journey tests and axe checks.
- Review comments hold agent caveats and required human verification.

The important demo move is not "the agent found a violation." It is:

> the agent reproduced a high-stakes failure, prepared the repair, and produced
> reviewable evidence that can move through the engineering workflow.

## Evidence model

Each finding stores:

- Journey step and persona.
- Observable blocker.
- Affected user group.
- Social harm statement.
- Proposed repair target.
- Acceptance test.
- Guardrail or human-review requirement.

## Safety boundaries

AccessBridge must not claim legal certification. It can produce reviewable
evidence, suggest code changes, and generate tests. The final decision remains
with service owners, accessibility specialists, policy owners, and engineers.

