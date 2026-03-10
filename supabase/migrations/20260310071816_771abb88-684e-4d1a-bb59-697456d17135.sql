
-- Create startup applications table
CREATE TABLE public.startup_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  startup_name text NOT NULL,
  founder_name text NOT NULL,
  email text NOT NULL,
  industry text NOT NULL,
  description text,
  funding_stage text,
  website text,
  pitch_deck_url text,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.startup_applications ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts (public application form)
CREATE POLICY "Anyone can submit startup application"
  ON public.startup_applications
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Create storage bucket for pitch decks
INSERT INTO storage.buckets (id, name, public)
VALUES ('pitch-decks', 'pitch-decks', false);

-- Allow anonymous uploads to pitch-decks bucket
CREATE POLICY "Anyone can upload pitch decks"
  ON storage.objects
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (bucket_id = 'pitch-decks');
