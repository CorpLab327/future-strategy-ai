CREATE TABLE public.vault_access (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(email)
);

ALTER TABLE public.vault_access ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow anonymous insert on vault_access"
  ON public.vault_access
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public read on vault_access"
  ON public.vault_access
  FOR SELECT
  TO anon
  USING (true);