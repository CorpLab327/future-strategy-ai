ALTER POLICY "Deny all reads on pitch-decks"
ON storage.objects
TO anon, authenticated;