
-- Table for admin-requested documents from partners
CREATE TABLE public.document_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  application_id UUID REFERENCES public.partner_applications(id) ON DELETE CASCADE NOT NULL,
  partner_user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  -- Admin request info
  request_title TEXT NOT NULL,
  request_description TEXT NOT NULL,
  -- Partner submission
  submitted_doc_url TEXT,
  submitted_at TIMESTAMP WITH TIME ZONE,
  -- Status: pending | submitted | accepted | rejected
  status TEXT NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.document_requests ENABLE ROW LEVEL SECURITY;

-- Partners can read their own document requests
CREATE POLICY "Partners can read own document requests"
  ON public.document_requests FOR SELECT
  TO authenticated
  USING (auth.uid() = partner_user_id);

-- Partners can update (submit doc) their own document requests
CREATE POLICY "Partners can update own document requests"
  ON public.document_requests FOR UPDATE
  TO authenticated
  USING (auth.uid() = partner_user_id)
  WITH CHECK (auth.uid() = partner_user_id);

-- Admins can insert new document requests
CREATE POLICY "Admins can insert document requests"
  ON public.document_requests FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Admins can read all document requests
CREATE POLICY "Admins can read all document requests"
  ON public.document_requests FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Admins can update document requests (accept/reject)
CREATE POLICY "Admins can update document requests"
  ON public.document_requests FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Allow partners to upload to partner-docs bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('partner-docs', 'partner-docs', false)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Partners can upload own partner docs"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'partner-docs' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Partners can view own partner docs"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'partner-docs' AND (storage.foldername(name))[1] = auth.uid()::text);

-- Admins can view all partner docs
CREATE POLICY "Admins can view all partner docs"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'partner-docs' AND public.has_role(auth.uid(), 'admin'));
