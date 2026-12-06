---
marp: true
html: true
size: 4:3
paginate: true
title: "High-Quality Software"
draft: true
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

- Bugs are easy to find and fix.
- Features are easy to add or change.
- Maintainability matters, but it does not guarantee other qualities.

---

## Quality Attributes

- **Functional suitability:** Does it do what users need?
- **Reliability:** Does it keep working?
- **Performance efficiency:** Is it fast enough and mindful of resources?
- **Usability and accessibility:** Can people understand and use it?

---

## Quality Attributes

- **Security:** Is it protected from misuse?
- **Compatibility:** Does it work with other systems?
- **Portability:** Can it work in other environments?
- **Maintainability:** Can developers fix and change it safely?

Complexity makes maintenance harder and can eventually harm other qualities.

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

- A single-pass plan can be disrupted by unknown unknowns.
- Iterative development builds in small, usable slices.
- Feedback, collaboration, and adaptation help teams learn and adjust.
- Teams may use Agile, hybrid, or plan-driven processes as needed.

---

## Choose the Feedback Cycle

- Late integration and testing can make mismatched assumptions expensive to fix.
- Small, end-to-end slices expose problems earlier and create opportunities for feedback.
- Risk, regulation, and stakeholder access affect how much planning and control a team needs.
- Iteration also costs time: teams need disciplined tests, coordination, and regular feedback.

---

## Agile, Scrum, and DevOps

- Agile is a set of values and principles; Scrum is one framework, not a guarantee of agility.
- Reviews and retrospectives matter when teams use what they learn to adapt.
- CI and automated tests shorten the path from change to useful feedback.
- Containers, scripts, and delivery pipelines improve repeatability, but add maintenance and do not remove monitoring or release judgment.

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
- Good modularity helps teams find bugs and add features.

---

## OOP Design: APIE

Object-oriented design uses four principles to manage complexity:

- **Abstraction:** Focus on essential details; hide what users of a module do not need. Use when a complex system needs a simpler interface.
- **Polymorphism:** Use one interface for different implementations, avoiding type-check branches. Use when different types need to respond to the same operation in their own way.
- **Inheritance:** Share and extend behavior when there is a true "is-a" relationship. Use when a subtype can safely share its base type's behavior.
- **Encapsulation:** Keep data and its operations together, controlling access to internal details. Use when state should only change through defined operations.

---

## Design for Change

- Make dependencies explicit with **dependency injection** to reduce hidden coupling and improve testability.
- Prefer **composition** ("has-a") when parts can change independently.
- Use inheritance thoughtfully; overusing it can create a class explosion.

---

## SOLID Principles

SOLID helps make software easier to change and extend:

- **Single Responsibility Principle:** Give each module one responsibility. Use when a module has multiple unrelated reasons to change.
- **Open/Closed Principle:** Extend behavior without repeatedly modifying stable code. Use when new variations are expected and existing behavior should remain stable.
- **Liskov Substitution Principle:** Make sure a subtype can replace its base type without surprises. Use when designing or reviewing subtypes.
- **Interface Segregation Principle:** Keep interfaces focused; do not force clients to use methods they do not need. Use when clients need different subsets of an interface.
- **Dependency Inversion Principle:** Depend on abstractions, not concrete implementations. Use when high-level logic should work with swappable implementations.

Apply these where they help; using them everywhere can add unnecessary complexity.

---

## Requirements and Testing

- Understand the problem domain before designing; prototypes help reveal unknown requirements.
- **User stories** describe a role, goal, and benefit. Use-case diagrams clarify actors and system scope.
- Use unit, integration, and acceptance tests; rerun tests after changes to catch regressions.
- Test edge cases. Tests reduce risk, but cannot guarantee bug-free software.

---

## High-Level Tools and Automation

- High-level languages let tools handle low-level details.
- Frameworks provide shared structure and reusable components.
- Automated tests and static analysis check work repeatedly.
- Automation reduces repetitive, error-prone manual work.

---

## Examples of Tools

- **TypeScript:** Checks types before JavaScript runs.
- **React:** Updates the user interface as state changes.
- **Laravel:** Provides conventions and tools for common web application tasks.

These tools help manage complexity; they do not replace application-specific decisions.

---

## High-Level Languages and UI Components

- High-level languages abstract machine details; JavaScript runs in the
  browser, TypeScript adds static checks, and React organizes UI into
  components.
- Use JavaScript for small scripts, TypeScript when static checks help a
  growing codebase, and React when interactive UI benefits from components.
- Static types can catch mismatches during compilation, but tests are still
  needed to verify behavior.
- Components separate responsibilities, but add structure and tooling.
- HW3 uses one small app to illustrate these ideas.

---

## Verify Quality

Process, design, and automation help, but they do not guarantee quality.

Define quality goals, measure results, and verify that the software meets users' needs.

---

## Sources

[CSC 640: High Quality Software](https://github.com/nkuase/csc640/blob/main/pdf/1%20High%20Quality%20Software/0%20%20csc640_talk.pdf)

[HW2 answers](https://github.com/kidwella2/hw5-docs/tree/main/evidence/hw2)

[HW3 submission evidence](https://github.com/kidwella2/hw5-docs/tree/main/evidence/hw3)

This summary was drafted with AI assistance.
