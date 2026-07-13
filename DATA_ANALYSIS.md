# Restaurant Order Management System

## Data Analysis

## Overview

The assessment contains three major datasets:

1. Menu
2. Order History
3. Payments

These datasets are connected using relational database concepts.

---

# Database Design

Menus
↓

Categories
↓

Items
↓

Order History
↓

Payments

---

# Tables

## menus

Stores restaurant menu names.

Example:

Food

Drinks

Primary Key

menu_id

---

## categories

Stores item categories.

Examples

Starters

Soft Drinks

Mains

Desserts

Hot Drinks

Foreign Key

menu_id

Relationship

One Menu

↓

Many Categories

---

## items

Stores all menu items.

Examples

Item1

Item2

Item3

Attributes

Item Name

Category

Menu

Size

Price

Relationship

One Category

↓

Many Items

---

## order_history

Stores ordered items.

Each row represents one ordered item.

Example

Order 11

↓

Item5

↓

Qty 1

↓

Price 2.75

One order contains multiple rows.

Relationship

One Order

↓

Many Order Items

---

## payments

Stores payment information.

Each order can contain one or multiple payments.

Example

Order 11

↓

Cash

↓

10

↓

Card

↓

11.25

Relationship

One Order

↓

Many Payments

---

# Relationships

menus

1

↓

categories

1

↓

items

1

↓

order_history

1

↓

payments

---

# Findings

1. One Order contains multiple Items.

2. One Order can contain multiple Payments.

3. Payments use split payment.

Example

Cash + Card

4. Total

Price × Quantity

5. Payment Status

Completed

Refunded

6. Items belong to Categories.

7. Categories belong to Menu.

8. Food and Drinks are separated.

9. Some items have multiple Sizes.

Example

Small

Large

10. Payment stores

Tips

Discount

Amount Due

Total Paid

---

# Assumptions

Order ID is the parent key.

Payment table is linked using Order ID.

Items are linked using Item ID.

Category is linked using Category ID.

Menu is linked using Menu ID.

---

# Backend Design

Flask

↓

REST API

↓

MySQL

↓

React Frontend

---

# APIs

GET /api/orders

Returns

Orders

Items

Payments

Order Total

GET /api/orders/{id}

Returns

Single Order

GET /api/menu

Returns Menu

GET /api/payments

Returns Payments

---

# Security

Environment Variables

Parameterized SQL Queries

Input Validation

CORS Enabled

---

# Performance

Database Indexes

JOIN Queries

Minimal Database Calls

Reusable Connection

---

# Conclusion

The application follows a normalized relational database design.

The API returns complete order information with items and payments.

The frontend displays dashboards, orders, menu, and payments using React.
