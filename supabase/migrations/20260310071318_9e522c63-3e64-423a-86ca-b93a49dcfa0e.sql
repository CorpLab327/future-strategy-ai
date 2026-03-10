
ALTER TABLE public.diagnostic_leads
  ADD COLUMN IF NOT EXISTS full_name text,
  ADD COLUMN IF NOT EXISTS website text,
  ADD COLUMN IF NOT EXISTS decision_role text,
  ADD COLUMN IF NOT EXISTS startup_category text,
  ADD COLUMN IF NOT EXISTS technologies text[],
  ADD COLUMN IF NOT EXISTS challenges text[],
  ADD COLUMN IF NOT EXISTS capital_use_plan text[],
  ADD COLUMN IF NOT EXISTS long_term_ambition text;
