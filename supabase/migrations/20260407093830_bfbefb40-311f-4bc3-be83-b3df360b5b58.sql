-- Drop overly broad SELECT and DELETE policies on pitch-decks bucket
DROP POLICY IF EXISTS "Authenticated users can view pitch decks" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete pitch decks" ON storage.objects;