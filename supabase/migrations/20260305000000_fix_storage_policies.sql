-- Fix storage bucket policies for better access

-- Drop existing policies
DROP POLICY IF EXISTS "Users can upload own KYC docs" ON storage.objects;
DROP POLICY IF EXISTS "Users can view own KYC docs" ON storage.objects;
DROP POLICY IF EXISTS "Users can upload partner docs" ON storage.objects;
DROP POLICY IF EXISTS "Users can view partner docs" ON storage.objects;

-- Create more permissive policies for authenticated users
-- KYC Documents bucket
CREATE POLICY "Authenticated users can upload to kyc-documents"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'kyc-documents');

CREATE POLICY "Authenticated users can read from kyc-documents"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'kyc-documents');

CREATE POLICY "Authenticated users can update kyc-documents"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'kyc-documents');

-- Partner Documents bucket
CREATE POLICY "Authenticated users can upload to partner-docs"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'partner-docs');

CREATE POLICY "Authenticated users can read from partner-docs"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (bucket_id = 'partner-docs');

CREATE POLICY "Authenticated users can update partner-docs"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING (bucket_id = 'partner-docs');

-- Make buckets public for easier access (optional - remove if you want private)
UPDATE storage.buckets 
SET public = true 
WHERE id IN ('kyc-documents', 'partner-docs');
