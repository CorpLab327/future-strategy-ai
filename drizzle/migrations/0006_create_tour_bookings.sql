CREATE TABLE public.tour_bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  company text,
  phone text,
  visitors integer NOT NULL DEFAULT 1 CHECK (visitors BETWEEN 1 AND 20),
  visit_date date NOT NULL CHECK (extract(isodow from visit_date) BETWEEN 1 AND 5),
  visit_time text NOT NULL CHECK (visit_time ~ '^1[1-6]:00$'),
  notes text,
  language text NOT NULL DEFAULT 'en',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX tour_bookings_visit_idx ON public.tour_bookings (visit_date, visit_time);
GRANT ALL ON public.tour_bookings TO service_role;
ALTER TABLE public.tour_bookings ENABLE ROW LEVEL SECURITY;