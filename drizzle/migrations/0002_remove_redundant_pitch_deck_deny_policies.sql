DROP POLICY IF EXISTS "Deny all reads on pitch-decks" ON storage.objects;
DROP POLICY IF EXISTS "Deny all deletes on pitch-decks" ON storage.objects;
COMMENT ON POLICY "Admins read blog images" ON storage.objects IS 'Only role-validated admins may list files or generate signed URLs; pitch-decks has no SELECT or DELETE policy and remains default-denied.';