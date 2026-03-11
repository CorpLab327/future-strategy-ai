
-- Drop the old permissive upload policy and replace with one that restricts file extensions
DROP POLICY IF EXISTS "Anyone can upload pitch decks" ON storage.objects;

CREATE POLICY "Anyone can upload pitch decks with type restriction"
  ON storage.objects FOR INSERT TO anon, authenticated
  WITH CHECK (
    bucket_id = 'pitch-decks' AND
    storage.extension(name) IN ('pdf', 'ppt', 'pptx')
  );
