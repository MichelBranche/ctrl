-- Featured flags for the public Projects navbar, edited from /admin/sito/contenuti.
-- Rollback: DROP TABLE site_project_featured;
CREATE TABLE IF NOT EXISTS site_project_featured (
  slug TEXT PRIMARY KEY,
  featured INTEGER NOT NULL DEFAULT 0,
  featured_order INTEGER,
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
