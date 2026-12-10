# Architecture Overview

**Version:** 0.2.0

**Status:** Approved

**Last Updated:** 1405/09/19 (2026-12-10)

**Author:** Saeid Ghorbani

---

# Purpose

This document summarizes the high-level architectural decisions of the project.

Its purpose is to keep architectural decisions consistent throughout development and provide a single reference for future contributors.

---

# System Architecture

## Decision

Full-stack Next.js application.

## Reason

The project is developed as a single Next.js application using App Router and Route Handlers.

This approach simplifies development while keeping the option to extract the backend into a dedicated service in the future if project requirements change.

---

# Application Architecture

## Decision

Monolithic application.

## Reason

The project is developed by a single developer and does not require a Micro Frontend architecture.

A monolithic application keeps the codebase simpler, easier to maintain, and more suitable for the current project scope.

---

# Repository Strategy

## Decision

Single repository.

## Reason

The project currently consists of a single application.

Using a monorepo would introduce unnecessary complexity at this stage.

If additional applications (Admin, Mobile, Shared Packages, etc.) are introduced in the future, migrating to a monorepo will be considered.

---

# Frontend Architecture

## Decision

Feature-based architecture.

## Reason

The application is organized around business features rather than technical layers.

Each feature owns its own components, hooks, services, validation, types, and related code whenever possible.

This structure improves scalability, maintainability, and feature isolation.

---

# Folder Structure

## Decision

The shop, the admin panel, and authentication live in a single application on a single domain. They are separated using Next.js Route Groups, each with its own layout:

- `(auth)`: login and registration
- `(shop)`: shop, cart, checkout, and customer account
- `(admin)`: admin panel under `/admin`

Route Groups do not affect URLs. The `app/` directory contains routing only; business code lives in `features/`.

app/
├── (auth)/ # minimal layout
│ ├── login/
│ └── register/
├── (shop)/ # shop layout (header, footer, cart)
│ ├── page.tsx # / (shop home)
│ ├── shop/ # product listing
│ ├── product/[slug]/
│ ├── cart/
│ ├── checkout/ # login required
│ │ ├── success/
│ │ └── failed/
│ └── account/ # login required
│ ├── profile/
│ ├── orders/
│ └── addresses/
├── (admin)/
│ └── admin/ # admin layout (sidebar), admin role required
│ ├── products/
│ ├── orders/
│ └── users/
├── api/ # Route Handlers
│ └── payment/callback/ # payment gateway return endpoint (later)
├── not-found.tsx
└── error.tsx

features/ # auth, products, cart, checkout, orders, account, admin
shared/ # common UI components, utils, types

## Access Control

| Zone          | Who                | Routes                                                          |
| ------------- | ------------------ | --------------------------------------------------------------- |
| Public        | Everyone           | `/`, `/shop`, `/product/[slug]`, `/cart`, `/login`, `/register` |
| Authenticated | Any logged-in user | `/account/*`, `/checkout/*`                                     |
| Admin         | Role `admin` only  | `/admin/*`                                                      |

- There is a single user model and a single login system. Admin is a regular user with the `admin` role, so an admin can also have an account, a cart, and place orders.
- Roles for now: `admin` and `customer`.
- Authentication for now: username and password form only.
- The cart is public. Login is mandatory at checkout.
- A logged-in user visiting `/login` or `/register` is redirected to `/account`.
- Middleware only redirects as a first layer. Every Route Handler and Server Action must verify authentication and role on the server itself, since middleware alone does not protect direct API calls.
- The admin panel is excluded from search engines (`noindex` and `robots.txt`).

## Reason

A single domain with route-based separation is the standard approach for Next.js shops (similar to WordPress with WooCommerce and `/wp-admin`) and avoids the deployment, CORS, and shared-authentication complexity of subdomains.

Separate layouts per Route Group keep the shop, admin panel, and auth pages visually independent. Access rules are enforced by roles and server-side checks, not by URL separation.

A dedicated landing page is deferred. The home page acts as the shop showcase for now, and a landing page can be added later with a single `page.tsx`.

Legal and content pages (`about`, `contact`, `faq`, `terms`, `privacy`, `shipping`, `returns`) will be added inside `(shop)` before launch.

---

# Business Logic

## Decision

Business logic follows lightweight Clean Architecture principles.

## Reason

Business logic should remain independent from UI components and framework-specific implementations whenever possible.

This improves maintainability, testability, and future extensibility while avoiding unnecessary architectural complexity.

---

# State Management

## Decision

Zustand.

## Reason

The application currently requires lightweight global state management.

Zustand provides a simple API with minimal boilerplate while remaining scalable for the expected project size.

Global state should be limited to application-wide concerns such as authentication and shopping cart.

Feature-specific state should remain local whenever possible.

---

# Backend Strategy

## Current Decision

The project currently focuses on frontend development.

Next.js Route Handlers will be used only to provide mock API endpoints with sample data during frontend implementation.

The backend architecture, database design, API structure, and business layer will be designed after the first frontend features are completed.

---

# Rendering Strategy

## Status

Deferred.

## Notes

Rendering strategies (SSR, SSG, ISR, Dynamic Rendering, Server Components, Client Components, caching, and revalidation) will be documented during feature implementation.

---

# Testing & CI/CD

## Status

Deferred.

## Notes

Testing strategy and CI/CD pipeline will be introduced after the first functional feature is implemented.

---

# Future Architecture Decisions

The following topics will be documented as the project evolves:

- Authentication Architecture (session mechanism, password storage, token strategy)
- Backend Architecture
- API Design
- Database Design
- Rendering Strategy
- Testing Strategy
- CI/CD Pipeline
- Deployment Strategy
