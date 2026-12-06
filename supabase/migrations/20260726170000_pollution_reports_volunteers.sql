-- ─── Pollution Reports Table ─────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.pollution_reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  location_description TEXT NOT NULL,
  gps_coordinates TEXT,
  pollution_type TEXT NOT NULL,
  severity_level TEXT NOT NULL,
  description TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_pollution_reports_created_at ON public.pollution_reports(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_pollution_reports_status ON public.pollution_reports(status);

ALTER TABLE public.pollution_reports ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anyone_can_insert_pollution_reports" ON public.pollution_reports;
CREATE POLICY "anyone_can_insert_pollution_reports"
ON public.pollution_reports
FOR INSERT
TO public
WITH CHECK (true);

DROP POLICY IF EXISTS "anyone_can_read_pollution_reports" ON public.pollution_reports;
CREATE POLICY "anyone_can_read_pollution_reports"
ON public.pollution_reports
FOR SELECT
TO public
USING (true);

-- ─── Volunteer Registrations Table ───────────────────────────────────────────

CREATE TABLE IF NOT EXISTS public.volunteer_registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  skills TEXT NOT NULL,
  region TEXT NOT NULL,
  motivation TEXT,
  availability TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending',
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_volunteer_registrations_created_at ON public.volunteer_registrations(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_volunteer_registrations_status ON public.volunteer_registrations(status);

ALTER TABLE public.volunteer_registrations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anyone_can_insert_volunteer_registrations" ON public.volunteer_registrations;
CREATE POLICY "anyone_can_insert_volunteer_registrations"
ON public.volunteer_registrations
FOR INSERT
TO public
WITH CHECK (true);

DROP POLICY IF EXISTS "anyone_can_read_volunteer_registrations" ON public.volunteer_registrations;
CREATE POLICY "anyone_can_read_volunteer_registrations"
ON public.volunteer_registrations
FOR SELECT
TO public
USING (true);

DROP POLICY IF EXISTS "anyone_can_update_volunteer_registrations" ON public.volunteer_registrations;
CREATE POLICY "anyone_can_update_volunteer_registrations"
ON public.volunteer_registrations
FOR UPDATE
TO public
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "anyone_can_delete_volunteer_registrations" ON public.volunteer_registrations;
CREATE POLICY "anyone_can_delete_volunteer_registrations"
ON public.volunteer_registrations
FOR DELETE
TO public
USING (true);

DROP POLICY IF EXISTS "anyone_can_update_pollution_reports" ON public.pollution_reports;
CREATE POLICY "anyone_can_update_pollution_reports"
ON public.pollution_reports
FOR UPDATE
TO public
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "anyone_can_delete_pollution_reports" ON public.pollution_reports;
CREATE POLICY "anyone_can_delete_pollution_reports"
ON public.pollution_reports
FOR DELETE
TO public
USING (true);
