DROP POLICY IF EXISTS "Allow anonymous insert on vault_access" ON public.vault_access;
CREATE POLICY "Allow anonymous insert on vault_access" ON public.vault_access FOR INSERT TO anon
WITH CHECK (char_length(email) BETWEEN 5 AND 255 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$');

DROP POLICY IF EXISTS "Anyone can submit diagnostic lead" ON public.diagnostic_leads;
CREATE POLICY "Anyone can submit diagnostic lead" ON public.diagnostic_leads FOR INSERT TO anon, authenticated
WITH CHECK (char_length(email) BETWEEN 5 AND 255 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(btrim(company_name)) BETWEEN 1 AND 200
  AND (challenge IS NULL OR char_length(challenge) <= 5000));

DROP POLICY IF EXISTS "Anyone can request the strategic deck" ON public.deck_requests;
CREATE POLICY "Anyone can request the strategic deck" ON public.deck_requests FOR INSERT TO anon, authenticated
WITH CHECK (char_length(email) BETWEEN 5 AND 255 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(btrim(full_name)) BETWEEN 1 AND 200
  AND char_length(btrim(company)) BETWEEN 1 AND 200);

DROP POLICY IF EXISTS "Anyone can submit enquiry" ON public.enquiries;
CREATE POLICY "Anyone can submit enquiry" ON public.enquiries FOR INSERT TO anon, authenticated
WITH CHECK (char_length(email) BETWEEN 5 AND 255 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(btrim(name)) BETWEEN 1 AND 200
  AND (message IS NULL OR char_length(message) <= 10000));

DROP POLICY IF EXISTS "Anyone can submit startup application" ON public.startup_applications;
CREATE POLICY "Anyone can submit startup application" ON public.startup_applications FOR INSERT TO anon, authenticated
WITH CHECK (char_length(email) BETWEEN 5 AND 255 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(btrim(startup_name)) BETWEEN 1 AND 200
  AND char_length(btrim(founder_name)) BETWEEN 1 AND 200
  AND char_length(btrim(industry)) BETWEEN 1 AND 200);

DROP POLICY IF EXISTS "Anyone can submit a lead" ON public.leads;
CREATE POLICY "Anyone can submit a lead" ON public.leads FOR INSERT TO anon, authenticated
WITH CHECK (char_length(email) BETWEEN 5 AND 255 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(btrim(full_name)) BETWEEN 1 AND 200
  AND char_length(btrim(company)) BETWEEN 1 AND 200);