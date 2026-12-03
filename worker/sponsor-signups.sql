-- The sponsor sign-up (/github-sponsor-sign-up/, worker/routes/sponsor-signup.ts): one row per
-- sign-up, kept even when the mail to support@ fails. A new table next to the contact form's in
-- the database opensheetmusicdisplay_contact; additive, safe to apply twice:
--   npx wrangler d1 execute opensheetmusicdisplay_contact --remote --file=worker/sponsor-signups.sql
--
-- ip is only for the per-IP rate limit (5 in 10 minutes). Every request that reaches the database
-- first clears it on rows older than 10 minutes, and so does the Worker's hourly cron
-- (sponsorSignupCleanup in worker/routes/sponsor-signup.ts), which also deletes rows older than
-- 30 days.

CREATE TABLE IF NOT EXISTS sponsor_signups (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT    NOT NULL DEFAULT (datetime('now')),
  github     TEXT    NOT NULL,
  discord    TEXT    NOT NULL DEFAULT '',
  email      TEXT    NOT NULL,
  ip         TEXT,
  mail_sent  INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_sponsor_signups_ip_time ON sponsor_signups (ip, created_at);
