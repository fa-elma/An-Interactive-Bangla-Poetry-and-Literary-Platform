-- Migration: Add site_settings key-value table with configurable merchant payment number
CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

INSERT OR IGNORE INTO site_settings (key, value) VALUES ('payment_number', '01765-655733');
