---
title: "HW3: High-Level Languages"
weight: 4
---

## What higher-level tools add

High-level languages abstract machine details, reducing low-level work and
making programs easier to write and maintain. JavaScript is a flexible
browser language for small scripts and prototypes; TypeScript adds static
checks that help as codebases grow. React is a UI library for organizing
interactive interfaces into components.

## Type safety and components

The [TypeScript `Todo` interface](https://github.com/kidwella2/hw5-docs/blob/main/evidence/hw3/typescript-todo/app.ts#L1-L5)
requires a numeric ID, text, and a completion flag. The compiler can reject a
string ID before execution, but a valid type does not prove that the correct
task was updated. JavaScript runs without the TypeScript build step, but does
not provide that static check.

In the [React app](https://github.com/kidwella2/hw5-docs/blob/main/evidence/hw3/react-todo/App.tsx),
`App` owns the Todo list and passes an add callback to
[`TodoInput`](https://github.com/kidwella2/hw5-docs/blob/main/evidence/hw3/react-todo/components/TodoInput.tsx).
This separates input handling from list state, but adds components and build
tools. The same small app in all three versions makes that tradeoff visible;
it does not show how the approaches perform on a large project.

Reading the versions side by side shows a limit of types. The JavaScript and
TypeScript apps find a todo by its position in the list (`toggleTodo(index)`),
while React finds it by `id`. TypeScript compiled both approaches without
complaint, because types check data shapes, not design choices. Position works
for this small list but would break if the list were filtered or reordered.

## Verification

With Node.js 26.13.0, `npm ci` followed by `npm run build -- --noEmit`
succeeds in `typescript-todo/`. In `react-todo/`, `npm ci` followed by
`npm run build` succeeds, including the TypeScript check and Vite production
build. These commands check types and the build, not Todo behavior.

Screenshots of each running app:
[JavaScript](https://github.com/kidwella2/hw5-docs/blob/main/evidence/hw3/javascript-todo/js-todo.png),
[TypeScript](https://github.com/kidwella2/hw5-docs/blob/main/evidence/hw3/typescript-todo/ts-todo.png), and
[React + TypeScript](https://github.com/kidwella2/hw5-docs/blob/main/evidence/hw3/react-todo/react-todo.png).
All three show the same interface: an input with an Add button, a list where
each task has a Delete button, a completed task shown struck through, and a
Clear Completed button that appears when a task is completed. This shows that
the same features are present in all three versions, so differences come from
the language and framework, not the requirements.

The screenshots show one moment in each app. They do not show every action,
input, browser, or accessibility need. The
[HW3 README](https://github.com/kidwella2/hw5-docs/tree/main/evidence/hw3)
provides the run instructions.

## Sources

[HW3 submission evidence](https://github.com/kidwella2/hw5-docs/tree/main/evidence/hw3)

This summary was drafted with AI assistance.
