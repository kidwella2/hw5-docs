---
title: "HW4: Personal Finance API"
weight: 5
---

## Design and Automation

HW4 implements the same API in two stages. Stage 1 uses PHP, PDO, MySQL,
and NGINX. Stage 2 uses Laravel routing, controllers, Eloquent, and Sanctum.
Laravel provides common features instead of implementing them directly.

Scripts and Docker Compose make setup more repeatable, and a shared test
runner checks both versions. Laravel and Docker add dependencies, learning,
build time, and maintenance. The conversion script copies a prepared Laravel
implementation; it does not translate Stage 1 code or data. Developers still
review failures, maintain the implementations, and manage credentials.

See the [Stage 1 and Stage 2 comparison](https://github.com/kidwella2/personal-finance-api/blob/main/presentation/comparison.md).
Stage 2 keeps the same API contract and shared tests, so the framework change
can be checked against the same criteria.

## Process and Lessons

The [Stage 2 plan](https://github.com/kidwella2/personal-finance-api/blob/main/plan/HW4_plan_stage2.md)
sets four milestones with planned dates, actual dates, and comments. Each was
finished on or before its planned date; two finished early. The dates are
self-reported, so the linked commits and Pages run are the evidence.

Milestone 1 [improved authentication](https://github.com/kidwella2/personal-finance-api/commit/a29ee87).
Stage 1 first returned fixed demo tokens that never expired, which could pass a
check that only looks for a token. The fix issues a random token per login,
stores only its hash, and expires it after one hour. The shared test now
requires a different token for each login. Lesson: write criteria specific
enough to catch weak implementations, then keep the tests and contract in step.

## Acceptance and Limits

The [acceptance criteria](https://github.com/kidwella2/personal-finance-api/blob/main/plan/acceptance.md)
define expected behavior, including authentication, transactions, and error
responses. For example, a request without a token must return `401`, and a
transaction with a negative amount must return `400`. The saved results show
these checks passing and report 30 passed and 0 failed for both
[Stage 1](https://github.com/kidwella2/personal-finance-api/blob/main/code/tests/javascript/test_results.txt)
and [Stage 2 with Docker](https://github.com/kidwella2/personal-finance-api/blob/main/code/tests/javascript/stage2_test_results.txt);
[local Stage 2](https://github.com/kidwella2/personal-finance-api/blob/main/code/tests/javascript/stage2_local_test_results.txt)
also records 30 passed and 0 failed.

These are saved results, not new test runs. They check selected API behavior,
not every input, production environment, or security threat. The
[test instructions](https://github.com/kidwella2/personal-finance-api#setup-run-and-test)
warn that the test wrappers reset their target databases; use disposable data.
The lesson is to compare both implementations against the same criteria, not
assume a framework makes either one correct.

This summary was drafted with AI assistance.
