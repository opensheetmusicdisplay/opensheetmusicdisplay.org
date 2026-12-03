-- D1 schema for the AI accompaniment demo (worker/routes/ai-accompaniment.ts): its daily limits
-- and the generations it is polling. Additive: two tables next to the contact form's
-- (the kit's worker/schema.sql), nothing else changes. Apply with:
--   npx wrangler d1 execute opensheetmusicdisplay_contact --local  --file=worker/ai-schema.sql
--   npx wrangler d1 execute opensheetmusicdisplay_contact --remote --file=worker/ai-schema.sql
-- No IP address is stored: a visitor is an HMAC-SHA-256 of their address and the day (the hour
-- for login failures), keyed from the login secrets (see the route). The route deletes rows older
-- than seven days whenever the page asks for its limits.

CREATE TABLE IF NOT EXISTS ai_demo_jobs (
  id            TEXT    PRIMARY KEY,           -- random UUID, the browser's handle on the job
  day           TEXT    NOT NULL,              -- UTC date the job started, YYYY-MM-DD
  visitor       TEXT    NOT NULL,              -- HMAC of IP address and day
  created_at    INTEGER NOT NULL,              -- ms since 1970
  model         TEXT    NOT NULL,              -- an id from worker/routes/ai-models.ts
  provider      TEXT    NOT NULL,              -- runware | mureka | kie
  status        TEXT    NOT NULL,              -- submitting | running | done | failed | rejected
  provider_task TEXT,                          -- the service's task id
  stage         TEXT,                          -- the service's last progress word
  results       TEXT,                          -- JSON [{url, seconds}]: the service's addresses, never sent to the browser
  error         TEXT,                          -- what the visitor was told, without secrets
  polled_at     INTEGER NOT NULL DEFAULT 0     -- ms; at most one poll of the service every 4 s
);

-- The limit checks: today's jobs, per visitor.
CREATE INDEX IF NOT EXISTS idx_ai_demo_jobs_day ON ai_demo_jobs (day, visitor, status);
CREATE INDEX IF NOT EXISTS idx_ai_demo_jobs_created ON ai_demo_jobs (created_at);

CREATE TABLE IF NOT EXISTS ai_demo_login_failures (
  visitor TEXT    NOT NULL,                    -- HMAC of IP address and hour
  hour    TEXT    NOT NULL,                    -- UTC, YYYY-MM-DDTHH
  count   INTEGER NOT NULL DEFAULT 0,          -- attempts with credentials, minus the right ones
  PRIMARY KEY (visitor, hour)
);
