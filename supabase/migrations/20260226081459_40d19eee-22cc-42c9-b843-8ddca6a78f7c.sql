
-- Drop old partner_applications and recreate with KYC fields
DROP TABLE IF EXISTS public.partner_applications;

CREATE TABLE public.partner_applications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  -- Basic Info (Step 1)
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  course TEXT,
  college TEXT NOT NULL,
  year_of_study TEXT,
  vehicle_type TEXT,
  city TEXT,
  message TEXT,
  -- KYC Info (Step 2)
  aadhaar_number TEXT,
  pan_number TEXT,
  aadhaar_doc_url TEXT,
  pan_doc_url TEXT,
  -- Status
  status TEXT NOT NULL DEFAULT 'pending',
  kyc_submitted BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.partner_applications ENABLE ROW LEVEL SECURITY;

-- Partners can insert their own application
CREATE POLICY "Users can insert own application"
  ON public.partner_applications FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Partners can read their own application
CREATE POLICY "Users can read own application"
  ON public.partner_applications FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Partners can update their own application (for KYC step)
CREATE POLICY "Users can update own application"
  ON public.partner_applications FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Partner queries/requests table
CREATE TABLE public.partner_queries (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  application_id UUID REFERENCES public.partner_applications(id) ON DELETE CASCADE NOT NULL,
  subject TEXT NOT NULL,
  description TEXT NOT NULL,
  query_type TEXT NOT NULL DEFAULT 'activation',
  status TEXT NOT NULL DEFAULT 'open',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.partner_queries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can insert own queries"
  ON public.partner_queries FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can read own queries"
  ON public.partner_queries FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- Storage bucket for KYC documents
INSERT INTO storage.buckets (id, name, public)
VALUES ('kyc-documents', 'kyc-documents', false);

-- Storage policies
CREATE POLICY "Users can upload own KYC docs"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'kyc-documents' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Users can view own KYC docs"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'kyc-documents' AND (storage.foldername(name))[1] = auth.uid()::text);
