---
marp: true
html: true
size: 4:3
paginate: true
title: "High-Quality Software"
---

# High-Quality Software

Managing complexity to meet users' needs

---

## The Name of the Game

Software engineering is **managing complexity** to deliver quality products.

- Teams deliver code, tests, and documentation.
- They must work within limits on time, money, and people.
- Teamwork helps manage complexity, but also requires communication and coordination.

---

## What Is High-Quality Software?

High-quality software meets users' needs across multiple quality attributes.

- Maintainability makes bugs easier to fix and features safer to add.
- Maintainability does not replace reliability, security, usability, or performance.

---

## Quality Attributes

- **Functional suitability:** Correct features solve the user's problem.
- **Reliability:** Consistent behavior lets users depend on the software.
- **Performance:** Suitable response time and resource use avoid delays and costs.
- **Usability and accessibility:** People can understand and use the product.

---

## Quality Attributes

- **Security:** Protect data and operations from misuse.
- **Compatibility:** Work with required systems and data.
- **Portability:** Run in intended environments without excessive rework.
- **Maintainability:** Make changes and fixes safely as needs change.

---

## Unknown Unknowns

Unknown unknowns are things we do not yet know we need to learn.

- They can disrupt plans, schedules, and budgets.
- Find them early by doing: build, research, analyze the domain, or model threats.
- Use what you learn to update the plan.

---

## Learn Early

- **Prototype:** Build an early version to discover problems and assumptions.
- **MVP:** Deliver the smallest usable product that tests important assumptions with real users.
- A prototype cannot reveal every production risk.
- An MVP still needs appropriate security and data integrity.

---

## Keep It Simple

- Choose the simplest solution that satisfies the constraints.
- Use rules and tools to manage complexity continuously.
- Beware of solutions that merely move complexity elsewhere.

---

## Software Process

Process manages complexity **over time**.

- Waterfall can fit stable requirements; change and late integration or testing can make fixes costly.
- Iterative development delivers small, end-to-end slices that expose assumptions earlier.
- Spiral development emphasizes risk; Agile, hybrid, and plan-driven approaches fit different needs for feedback and control.
- Iteration also requires regular feedback, coordination, and disciplined testing.

---

## Agile, Scrum, and DevOps

- Agile is a set of values; Scrum is one framework for applying them, not a guarantee of agility.
- Reviews and retrospectives help when teams act on what they learn.
- DevOps shares responsibility between development and operations.
- Containers and scripts improve repeatability, but need maintenance and do not replace monitoring or release judgment.

---

## CI/CD

CI/CD automates work that supports frequent delivery:

- **Continuous integration:** Merge changes frequently and automatically build and test them.
- **Continuous delivery:** Keep the software ready to deploy.
- **Continuous deployment:** Automatically release passing changes to production.

CI/CD supports agility; it is not the definition of Agile.

---

## Software Design

Design manages complexity **in the structure** of software.

- Divide the system into modules with clear interfaces.
- Keep interfaces small and stable, and hide internal details.
- Reduce coupling so changes in one module affect fewer others.

---

## OOP Design: APIE

Object-oriented design uses four principles to manage complexity:

- **Abstraction:** Expose essential details through a simpler interface.
- **Polymorphism:** Let different implementations respond through a shared interface.
- **Inheritance:** Share behavior through a safe "is-a" relationship.
- **Encapsulation:** Keep state and its operations together, with controlled access.

---

## Design for Change

- **Dependency injection** makes dependencies explicit and easier to replace or test.
- **Composition** keeps parts that change independently separate.
- Deep inheritance can create a class explosion, so use it carefully.

---

## SOLID Principles

SOLID guides change, but applying it mechanically can add complexity:

- **Single responsibility:** Give a module one main reason to change.
- **Open/closed:** Extend stable behavior without repeatedly modifying it.
- **Liskov substitution:** Subtypes must honor their base type's contract.

---

## SOLID Principles (continued)

- **Interface segregation:** Keep interfaces focused on client needs.
- **Dependency inversion:** High-level logic depends on abstractions.

---

## Requirements and Testing

- Clarify the problem domain before designing; prototypes help uncover unknown requirements.
- **User stories** describe a role, goal, and benefit. Use-case diagrams clarify actors and system scope.
- Unit, integration, and acceptance tests catch different kinds of problems.
- Rerun tests after changes and check edge cases; testing reduces risk but cannot guarantee bug-free software.

---

## High-Level Tools and Automation

- Languages abstract low-level details; frameworks provide reusable structure.
- TypeScript adds static checks; React organizes UI components; Laravel provides web conventions.
- Automated checks require maintenance and do not guarantee quality.
- HW3 compares JavaScript, TypeScript, and React using one app.

---

## HW3: Types and Components

- The [Todo type](https://github.com/kidwella2/hw5-docs/blob/main/evidence/hw3/typescript-todo/app.ts#L1-L5) requires a numeric ID; a string ID can be rejected before execution.
- [React's App](https://github.com/kidwella2/hw5-docs/blob/main/evidence/hw3/react-todo/App.tsx) owns the list; `TodoInput` sends it new input.
- Types cannot prove correct behavior; components and builds add complexity.

---

## HW3: Verification and Limits

- TypeScript checks and the React production build succeed; they check types, not behavior.
- Screenshots of [JavaScript](https://github.com/kidwella2/hw5-docs/blob/main/evidence/hw3/javascript-todo/js-todo.png), [TypeScript](https://github.com/kidwella2/hw5-docs/blob/main/evidence/hw3/typescript-todo/ts-todo.png), and [React](https://github.com/kidwella2/hw5-docs/blob/main/evidence/hw3/react-todo/react-todo.png) show the same features in all three.
- They show one moment, not every input. [Details](https://kidwella2.github.io/hw5-docs/hw3-evidence/).

---

## Verify Quality

Process, design, and automation help, but they do not guarantee quality.

Define quality goals, measure results, and verify that the software meets users' needs.

---

## HW4: Design and Automation

- Stage 1 uses PHP/PDO. Stage 2 uses Laravel for routing, models, and authentication.
- Scripts and Docker Compose make setup repeatable, but add dependencies and maintenance.
- The conversion script copies a prepared implementation.

[Stage 1 and Stage 2 comparison](https://github.com/kidwella2/personal-finance-api/blob/main/presentation/comparison.md)

---

## HW4: Process and Lessons

- The [Stage 2 plan](https://github.com/kidwella2/personal-finance-api/blob/main/plan/HW4_plan_stage2.md) records four milestones; each finished on or before its planned date.
- Milestone 1 [replaced fixed, non-expiring tokens](https://github.com/kidwella2/personal-finance-api/commit/a29ee87) with random, expiring ones.
- Lesson: write criteria specific enough to catch weak implementations.

---

## What I Learned

- A passing test proves only what it states.
- Types check shape, not design: two HW3 apps find a todo by position, React by `id`.
- The same app and tests make tool comparisons fair.
- Keep it simple: tools remove some work but add setup and maintenance.

---

## HW4: Acceptance and Limits

- [Acceptance criteria](https://github.com/kidwella2/personal-finance-api/blob/main/plan/acceptance.md) define expected API behavior and errors.
- Both saved runs report `401` for a request without a token.
- Saved results: [Stage 1](https://github.com/kidwella2/personal-finance-api/blob/main/code/tests/javascript/test_results.txt) and [Stage 2 with Docker](https://github.com/kidwella2/personal-finance-api/blob/main/code/tests/javascript/stage2_test_results.txt) each passed 30 tests with 0 failures.
- These are recorded results, not a new test run. Passing tests does not prove security or cover every situation.

---

## Sources

[CSC 640: High Quality Software](https://github.com/nkuase/csc640/blob/main/pdf/1%20High%20Quality%20Software/0%20%20csc640_talk.pdf)

[HW2 answers](https://github.com/kidwella2/hw5-docs/tree/main/evidence/hw2)

[HW3 submission evidence](https://github.com/kidwella2/hw5-docs/tree/main/evidence/hw3)

This summary was drafted with AI assistance.
