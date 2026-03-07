-- Contact form leads
CREATE TABLE public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  company text NOT NULL,
  challenge text,
  details text,
  source text DEFAULT 'contact_form',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a lead"
ON public.leads FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Blog posts (simple CMS)
CREATE TABLE public.blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  excerpt text,
  content text NOT NULL,
  category text NOT NULL DEFAULT 'SME Growth',
  cover_image text,
  author text DEFAULT 'CorporateLab Team',
  published boolean DEFAULT false,
  read_time text DEFAULT '5 min',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read published posts"
ON public.blog_posts FOR SELECT
TO anon, authenticated
USING (published = true);

-- Diagnostic leads
CREATE TABLE public.diagnostic_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  company_name text NOT NULL,
  industry text,
  annual_revenue text,
  growth_stage text,
  team_size text,
  business_model text,
  capital_needs text,
  challenge text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE public.diagnostic_leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit diagnostic lead"
ON public.diagnostic_leads FOR INSERT
TO anon, authenticated
WITH CHECK (true);