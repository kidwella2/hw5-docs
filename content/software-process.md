---
title: "Software Process"
weight: 2
---

A software process is how a team plans, builds, tests, and improves software.
The right process helps a team manage change and deliver useful software.

## Plan and Feedback

Waterfall plans work in sequence. It can fit projects with stable
requirements, but changing requirements, late testing, and late integration
can make problems costly. Royce warned that a simple one-pass approach is
risky.

Iterative work delivers small, complete features, then uses tests and feedback
to guide the next step. This can reveal problems sooner, but needs regular
feedback, coordination, and testing.

Spiral development focuses on risk. Agile focuses on teamwork, feedback, and
adapting to change. Neither is always best: safety-critical or regulated work
may need more planning and records.

HW4 applied this in small steps. The
[Stage 2 plan](https://github.com/kidwella2/personal-finance-api/blob/main/plan/HW4_plan_stage2.md)
has four milestones with planned and actual dates, and the same acceptance
tests were rerun at the Laravel and Docker milestones to confirm behavior had
not changed. The cost is keeping the plan and tests up to date.

## Practices and Automation

**Agile** is a set of values and principles. **Scrum** is one framework teams
can use to apply them; holding Scrum meetings alone does not make a team
Agile.

**Test-driven development (TDD)** starts with a test. **Continuous
integration (CI)** builds and tests changes as they are combined. Both help
find problems early, but tests and automation need maintenance.

**DevOps** shares responsibility between development and operations.
Containers and scripts make setup more repeatable, but need upkeep.
Automation does not replace monitoring or every release decision.

## Source

[HW2 answers](https://github.com/kidwella2/hw5-docs/tree/main/evidence/hw2)

This summary was drafted with AI assistance.
