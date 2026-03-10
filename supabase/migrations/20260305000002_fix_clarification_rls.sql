-- Fix RLS policies for clarification_requests and credential_grants
-- Allow admins to insert clarification requests and credentials

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Admins can insert clarification requests" ON public.clarification_requests;
DROP POLICY IF EXISTS "Admins can read all clarification requests" ON public.clarification_requests;
DROP POLICY IF EXISTS "Admins can insert credentials" ON public.credential_grants;
DROP POLICY IF EXISTS "Admins can read all credentials" ON public.credential_grants;

-- Allow admins (users with admin role) to insert clarification requests
CREATE POLICY "Admins can insert clarification requests"
  ON public.clarification_requests FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

-- Allow admins to read all clarification requests
CREATE POLICY "Admins can read all clarification requests"
  ON public.clarification_requests FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

-- Allow admins to insert credentials
CREATE POLICY "Admins can insert credentials"
  ON public.credential_grants FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );

-- Allow admins to read all credentials
CREATE POLICY "Admins can read all credentials"
  ON public.credential_grants FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.user_roles
      WHERE user_id = auth.uid() AND role = 'admin'
    )
  );
