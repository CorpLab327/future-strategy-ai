-- 1. Drop the open SELECT policy on vault_access
DROP POLICY IF EXISTS "Allow select for vault verification" ON public.vault_access;

-- 2. Create a SECURITY DEFINER function for email verification
CREATE OR REPLACE FUNCTION public.check_vault_email(p_email text)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.vault_access WHERE email = p_email
  );
$$;

-- 3. Drop old pitch-decks INSERT policy and recreate with size cap
DROP POLICY IF EXISTS "Anyone can upload pitch decks with type restriction" ON storage.objects;

CREATE POLICY "Anyone can upload pitch decks with restrictions"
ON storage.objects
FOR INSERT
TO anon, authenticated
WITH CHECK (
  bucket_id = 'pitch-decks'
  AND storage.extension(name) = ANY (ARRAY['pdf','ppt','pptx'])
  AND (octet_length(name) < 512)
);

-- 4. Add SELECT policy for pitch-decks (authenticated only)
CREATE POLICY "Authenticated users can view pitch decks"
ON storage.objects
FOR SELECT
TO authenticated
USING (bucket_id = 'pitch-decks');

-- 5. Add DELETE policy for pitch-decks (authenticated only)
CREATE POLICY "Authenticated users can delete pitch decks"
ON storage.objects
FOR DELETE
TO authenticated
USING (bucket_id = 'pitch-decks');