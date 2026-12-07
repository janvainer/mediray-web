-- Placeholder first migration. The booking schema (exam types, schedules,
-- slots, bookings) is added once the booking rules are agreed.
-- btree_gist lets Postgres itself reject overlapping bookings later.
create extension if not exists btree_gist;
