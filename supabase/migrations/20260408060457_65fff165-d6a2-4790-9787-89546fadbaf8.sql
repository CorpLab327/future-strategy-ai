
-- Deny SELECT on all sensitive PII tables for authenticated users
CREATE POLICY "Deny all reads on diagnostic_leads"
ON public.diagnostic_leads FOR SELECT
TO authenticated
USING (false);

CREATE POLICY "Deny all reads on leads"
ON public.leads FOR SELECT
TO authenticated
USING (false);

CREATE POLICY "Deny all reads on enquiries"
ON public.enquiries FOR SELECT
TO authenticated
USING (false);

CREATE POLICY "Deny all reads on startup_applications"
ON public.startup_applications FOR SELECT
TO authenticated
USING (false);

CREATE POLICY "Deny all reads on vault_access"
ON public.vault_access FOR SELECT
TO authenticated
USING (false);

-- Deny SELECT and DELETE on pitch-decks storage bucket
CREATE POLICY "Deny all reads on pitch-decks"
ON storage.objects FOR SELECT
TO authenticated
USING (false);

CREATE POLICY "Deny all deletes on pitch-decks"
ON storage.objects FOR DELETE
TO authenticated
USING (false);
