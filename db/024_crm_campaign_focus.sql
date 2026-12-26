-- Regions marked "In campagna" on the CRM Italy coverage map.
-- Also created by ensureCrmSchema. Rollback: DROP TABLE crm_campaign_focus.
CREATE TABLE IF NOT EXISTS crm_campaign_focus (
  id TEXT PRIMARY KEY,
  region_slug TEXT NOT NULL,
  sector TEXT NOT NULL DEFAULT 'tutti',
  target_leads INTEGER,
  created_by TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  UNIQUE(region_slug, sector)
);
