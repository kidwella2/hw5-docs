---
title: "Python, OOP, and UML"
weight: 3
---

## Python and Object-Oriented Design

Python is a high-level, dynamically typed language. Dynamic typing is flexible,
but some type errors may only appear at runtime. In [HW3](../hw3-evidence/),
the JavaScript Todo app has no type checks, while the TypeScript `Todo`
interface lets the compiler catch a wrong ID type before the app runs.

OOP uses abstraction, encapsulation, inheritance, and polymorphism. Organizing
software into modules with clear, stable interfaces hides implementation details
and limits how much a change affects other parts. Python can express interface-like
contracts with abstract base classes, protocols, or duck typing.

HW3's React app shows these ideas in small form. `TodoInput`, `TodoList`, and
`TodoItem` each have one job, `App` owns the state, and behavior is passed in
as callbacks (`onAdd`, `onToggle`, `onDelete`), so a component can change with
little effect on the others. The cost is more files and props to keep
consistent.

## UML

UML diagrams help communicate designs and requirements. Class diagrams show
structure and relationships; use case diagrams show user goals and system scope;
sequence diagrams show interactions over time.

## Source

[HW2 answers](https://github.com/kidwella2/hw5-docs/tree/main/evidence/hw2)

This summary was drafted with AI assistance.
