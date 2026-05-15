CREATE TABLE public.deck_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  company TEXT NOT NULL,
  role TEXT,
  email TEXT NOT NULL,
  partnership_interest TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.deck_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can request the strategic deck"
  ON public.deck_requests FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Deny all reads on deck_requests"
  ON public.deck_requests FOR SELECT
  TO anon, authenticated
  USING (false);

CREATE INDEX idx_deck_requests_created_at ON public.deck_requests(created_at DESC);
CREATE INDEX idx_deck_requests_email ON public.deck_requests(email);