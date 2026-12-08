# DynamoDB Access Patterns

<!-- With DynamoDB the queries come first, the table design follows from them.
     1. List every query the app needs (one row each).
     2. Derive keys and indexes so that every pattern is a single Query or GetItem (no Scan).
     3. Keep this file in sync with the IaC. -->

## Access Patterns

| # | Access pattern | Who / where | Operation | Key condition | Index | Notes |
|---|---|---|---|---|---|---|
| 1 | e.g. Get camper by id | Guest, detail page | GetItem | `PK = CAMPER#<id>`, `SK = PROFILE` | table | |
| 2 | e.g. List campers of a host | Host dashboard | Query | `GSI1PK = HOST#<id>` | GSI1 | sorted by created date |
| 3 | e.g. Bookings of a camper in a date range | Availability check | Query | `PK = CAMPER#<id>`, `SK between BOOKING#<from> and BOOKING#<to>` | table | |

## Table Design

| Entity | PK | SK | GSI1PK | GSI1SK | Attributes |
|---|---|---|---|---|---|
| Camper | `CAMPER#<id>` | `PROFILE` | `HOST#<hostId>` | `CAMPER#<createdAt>` | name, seats, pricePerNight, ... |
| Booking | `CAMPER#<id>` | `BOOKING#<startDate>#<id>` | `USER#<userId>` | `BOOKING#<startDate>` | endDate, status, ... |

## Decisions

- Single-table or multi-table? → ADR
- Billing mode: on-demand (Free Tier friendly) unless load is predictable.
