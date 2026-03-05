-- Add clarification request feature and portal credentials

-- Add clarification fields to partner_applications
ALTER TABLE public.partner_applications
ADD COLUMN IF NOT EXISTS clarification_requested BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS clarification_message TEXT,
ADD COLUMN IF NOT EXISTS clarification_requested_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS portal_username TEXT,
ADD COLUMN IF NOT EXISTS portal_password TEXT,
ADD COLUMN IF NOT EXISTS credentials_sent BOOLEAN DEFAULT false,
ADD COLUMN IF NOT EXISTS credentials_sent_at TIMESTAMP WITH TIME ZONE;

-- Create a table for clarification history
CREATE TABLE IF NOT EXISTS public.clarification_requests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  application_id UUID REFERENCES public.partner_applications(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  message TEXT NOT NULL,
  requested_by UUID REFERENCES auth.users(id) NOT NULL,
  resolved BOOLEAN DEFAULT false,
  resolved_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.clarification_requests ENABLE ROW LEVEL SECURITY;

-- Partners can read their own clarification requests
CREATE POLICY "Users can read own clarification requests"
  ON public.clarification_requests FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- Partners can update (resolve) their own clarification requests
CREATE POLICY "Users can update own clarification requests"
  ON public.clarification_requests FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid());

-- Create a table for credential history
CREATE TABLE IF NOT EXISTS public.credential_grants (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  application_id UUID REFERENCES public.partner_applications(id) ON DELETE CASCADE NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  portal_username TEXT NOT NULL,
  portal_password TEXT NOT NULL,
  granted_by UUID REFERENCES auth.users(id) NOT NULL,
  email_sent BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.credential_grants ENABLE ROW LEVEL SECURITY;

-- Partners can read their own credentials
CREATE POLICY "Users can read own credentials"
  ON public.credential_grants FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- Add index for better performance
CREATE INDEX IF NOT EXISTS idx_clarification_requests_application ON public.clarification_requests(application_id);
CREATE INDEX IF NOT EXISTS idx_clarification_requests_user ON public.clarification_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_credential_grants_application ON public.credential_grants(application_id);
CREATE INDEX IF NOT EXISTS idx_credential_grants_user ON public.credential_grants(user_id);
