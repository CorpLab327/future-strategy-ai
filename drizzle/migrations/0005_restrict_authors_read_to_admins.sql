DROP POLICY IF EXISTS "Anyone reads authors" ON public.authors;
REVOKE SELECT ON public.authors FROM anon;