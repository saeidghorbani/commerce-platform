# Git Workflow

**Version:** 0.1.0

**Status:** Approved

**Last Updated:** 1405/04/26 (2026-07-17)

**Author:** Saeid Ghorbani

---

## Purpose

This document defines the Git workflow, branching strategy, commit conventions, and collaboration rules used throughout this project.

All contributors should follow this workflow to maintain a clean, consistent, and maintainable Git history.

---

## Branching Strategy

This project follows the **GitHub Flow** workflow.

### Rules

- The `main` branch must always remain stable and deployable.
- Direct commits to `main` are not allowed.
- Every feature, bug fix, refactor, or documentation update must be developed in a separate branch.
- Changes are merged into `main` only through Pull Requests.

---

## Branch Naming Convention

Use meaningful branch names.

### Feature

```text
feature/authentication

feature/product-management

feature/shopping-cart
```
