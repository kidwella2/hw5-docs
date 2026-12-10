---
title: "HW4: Personal Finance API"
---

## Design and Automation

HW4 implements the same API in two stages. Stage 1 uses PHP, PDO, MySQL,
and NGINX. Stage 2 uses Laravel routing, controllers, Eloquent, and Sanctum.
Laravel provides common features instead of implementing them directly.

Scripts and Docker Compose make setup more repeatable, and a shared test
runner checks both versions. These tools add dependencies and maintenance.
The conversion script copies a prepared implementation.

See the [Stage 1 and Stage 2 comparison](https://github.com/kidwella2/personal-finance-api/blob/main/presentation/comparison.md).

## Acceptance and Limits

The [acceptance criteria](https://github.com/kidwella2/personal-finance-api/blob/main/plan/acceptance.md)
define expected behavior, including authentication, transactions, and error
responses. The saved results show 30 passed and 0 failed for both
[Stage 1](https://github.com/kidwella2/personal-finance-api/blob/main/code/tests/javascript/test_results.txt)
and [Stage 2 with Docker](https://github.com/kidwella2/personal-finance-api/blob/main/code/tests/javascript/stage2_test_results.txt).
These are recorded results, not a new test run. Passing these tests does not
prove the API is secure or works in every situation.

This summary was drafted with AI assistance.
