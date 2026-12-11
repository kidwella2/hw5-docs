---
title: "High-Quality Software"
weight: 1
---

High-quality software meets users' needs while remaining practical to
maintain. Managing complexity matters because a team must fix defects and add
features without making the system increasingly difficult to understand.
Maintainability alone is not enough: a maintainable application that loses
data or exposes it to unauthorized users is not high quality.

## Quality attributes

- **Functional suitability:** The software does the needed work correctly;
  otherwise, it does not solve the user's problem.
- **Reliability:** It continues working and handles failures appropriately,
  so users can depend on it.
- **Security:** It protects data and operations from misuse, reducing the
  risk of unauthorized access or changes.
- **Usability and accessibility:** People can understand and use it,
  including people using assistive technology.
- **Performance efficiency:** Response time and resource use meet the
  situation's needs, so users are not blocked by unnecessary delays or costs.
- **Compatibility:** It can work with required systems and data formats.
- **Portability:** It can run in its intended environments without excessive
  rework.
- **Maintainability:** Changes and fixes can be made and checked safely,
  helping the software remain useful as needs change.

Attributes can conflict. For example, extra security checks may add work or
delay for users; the right choice depends on the risk and requirements.
Specify an observable goal before claiming quality. In HW4, requiring a
`401` for a missing token is a testable security-related criterion, but one
passing check does not prove that the API is secure.

## Learn before committing

Unknown unknowns are problems the team does not yet know to look for.
Research, domain analysis, and early feedback can reveal them. A prototype
explores an assumption; an MVP is the smallest usable product that tests
important assumptions with users. Neither removes the need to protect data or
test production behavior.

## Process, design, and automation

**Process manages change over time.** Code-and-fix can start quickly but can
accumulate rework when requirements are unclear. Waterfall can suit stable
requirements, while iterative development delivers small slices and uses
feedback to adjust. Iteration exposes assumptions earlier but requires
coordination and frequent testing; regulated work may need more up-front
planning. Agile values feedback, Scrum is one framework for applying it, and
Spiral emphasizes risk. See [software process](../software-process/).

**Design limits the effects of change.** Cohesive modules with small
interfaces and hidden implementation details reduce coupling. Encapsulation
protects state; dependency injection makes a dependency explicit and
replaceable; composition combines focused parts without relying on deep
inheritance. SOLID principles can help, but extra interfaces and abstractions
are costly when they do not address a real need. See
[Python, OOP, and UML](../python-oop-uml/). In
[HW3](../hw3-evidence/), separating input from the list gives each component
a clearer responsibility, at the cost of more files and build tooling.

**Automation repeats checks, not judgment.** High-level languages and
frameworks hide low-level work but add dependencies and learning costs.
Continuous integration automatically builds and tests combined changes;
continuous delivery keeps a release ready, while continuous deployment
releases passing changes automatically. Tests and containers require upkeep,
and passing automation does not guarantee quality.

## Specify and verify

Write acceptance criteria before implementation and keep them consistent with
the behavior being tested. Unit tests check small pieces, integration tests
check interactions, and acceptance tests check expected behavior. Rerun tests
after changes and include failures and edge cases. Tests reduce risk; they do
not cover every input, environment, or security threat.

The [HW3 evidence](../hw3-evidence/) compares JavaScript, TypeScript, and
React using the same Todo application. The [HW4 evidence](../hw4-evidence/)
compares a PHP/PDO API with a Laravel implementation using the same acceptance
tests. Together they illustrate a practical rule: choose tools that address a
specific complexity, then check the result rather than assuming the tool
made the product better.

## What I learned from HW3 and HW4

- **A passing test proves only what it states.** HW4 login first passed with
  fixed tokens; the contract and test had to be tightened to require a
  different token each time (see [HW4](../hw4-evidence/#process-and-lessons)).
- **Types check shape, not design.** The JavaScript and TypeScript Todo apps
  find an item by list position while React uses its `id`; the compiler
  accepted both (see [HW3](../hw3-evidence/#type-safety-and-components)).
- **Same behavior makes comparison fair.** Reusing one Todo app in HW3 and one
  set of acceptance tests in HW4 let me judge tools by results, not opinion.
- **Keep it simple.** React, Laravel, and Docker removed some work but added
  setup, dependencies, and maintenance, so I use them only when the problem
  needs them.

## Sources and assistance

- [CSC 640: High Quality Software](https://github.com/nkuase/csc640/blob/main/pdf/1%20High%20Quality%20Software/0%20%20csc640_talk.pdf)
- [HW2 answers: process, design, and testing](https://github.com/kidwella2/hw5-docs/tree/main/evidence/hw2)
- [HW3 Todo examples and answers](https://github.com/kidwella2/hw5-docs/tree/main/evidence/hw3)
- [HW4 acceptance criteria and comparison](https://github.com/kidwella2/personal-finance-api)

This summary was drafted with AI assistance.
