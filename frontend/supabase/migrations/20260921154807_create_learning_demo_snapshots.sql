/*
# Create learning demo snapshots

1. New Tables
- `learning_demo_snapshots` stores the latest anonymous prototype session so a demo can preserve a learner's selected path and assessment outcome between visits.
- `id` is the generated row identifier.
- `learner_name` stores the display name used in the prototype.
- `mode` stores whether the learner is using automatic or manual adaptation.
- `assessment_score` stores the latest assessment score.
- `snapshot` stores the current learning-cycle summary as structured JSON.
- `created_at` stores when the snapshot was saved.

2. Security
- Row level security is enabled.
- This prototype intentionally has no sign-in screen, so anon and authenticated roles can perform CRUD against the shared demo snapshot.

3. Important Notes
- The table is intentionally single-tenant for an internal-round demonstration.
- No real student identity or sensitive academic record is stored.
*/

CREATE TABLE IF NOT EXISTS learning_demo_snapshots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  learner_name text NOT NULL,
  mode text NOT NULL DEFAULT 'automatic',
  assessment_score integer NOT NULL DEFAULT 0,
  snapshot jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE learning_demo_snapshots ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "demo snapshot select" ON learning_demo_snapshots;
CREATE POLICY "demo snapshot select" ON learning_demo_snapshots
  FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "demo snapshot insert" ON learning_demo_snapshots;
CREATE POLICY "demo snapshot insert" ON learning_demo_snapshots
  FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "demo snapshot update" ON learning_demo_snapshots;
CREATE POLICY "demo snapshot update" ON learning_demo_snapshots
  FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "demo snapshot delete" ON learning_demo_snapshots;
CREATE POLICY "demo snapshot delete" ON learning_demo_snapshots
  FOR DELETE TO anon, authenticated USING (true);