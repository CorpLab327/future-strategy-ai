ALTER POLICY "Deny all reads on leads" ON public.leads TO anon, authenticated;
ALTER POLICY "Deny all reads on diagnostic_leads" ON public.diagnostic_leads TO anon, authenticated;
ALTER POLICY "Deny all reads on enquiries" ON public.enquiries TO anon, authenticated;
ALTER POLICY "Deny all reads on vault_access" ON public.vault_access TO anon, authenticated;
ALTER POLICY "Deny all reads on startup_applications" ON public.startup_applications TO anon, authenticated;