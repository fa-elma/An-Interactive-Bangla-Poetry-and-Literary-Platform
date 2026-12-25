-- Migration: Add 3-day free trial tracking column to users table
ALTER TABLE users ADD COLUMN trial_started_at TEXT DEFAULT '';
