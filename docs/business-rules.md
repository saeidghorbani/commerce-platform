# Business Rules

**Version:** 0.1.0

**Status:** Approved

**Last Updated:** 1405/04/26 (2026-07-17)

**Author:** Saeid Ghorbani

---

## Purpose

This document defines the business rules governing the MVP.

---

## Users

- Users must sign in using their mobile number.
- Authentication is performed using OTP verification.
- Every user has exactly one mobile number.
- A user may have multiple roles.
- The MVP includes a single administrator.

---

## Products

- Products remain visible even when inventory reaches zero.
- Products with zero inventory cannot be purchased.
- Each product belongs to exactly one category.
- Administrators may deactivate products.
- Administrators may update product prices at any time.

---

## Shopping Cart

- Each user has one active shopping cart.
- The shopping cart is preserved after logout.
- Cart items must be validated against current inventory before checkout.

---

## Orders

- Orders cannot be cancelled by customers after successful payment.
- Orders are never physically deleted.
- Administrators may update order status.
- Failed payments keep the order pending and allow customers to retry payment.
- Successful payments reduce product inventory.

---

## Payment

- Payments are processed through an online payment gateway.
- Orders become active only after successful payment verification.

---

## Customer Profile

- Each customer may register multiple addresses.
- Each customer has exactly one mobile number.
