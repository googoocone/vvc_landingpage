-- 1. Add 'content' column to 'services' table
ALTER TABLE services ADD COLUMN IF NOT EXISTS content TEXT;

-- 2. Create 'service-images' storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('service-images', 'service-images', true)
ON CONFLICT (id) DO NOTHING;

-- 3. Storage Policies for 'service-images'

-- Public Access
CREATE POLICY "Public Access Service Images"
  ON storage.objects FOR SELECT
  USING ( bucket_id = 'service-images' );

-- Admin Upload
CREATE POLICY "Admin Upload Service Images"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK ( bucket_id = 'service-images' );

-- Admin Update
CREATE POLICY "Admin Update Service Images"
  ON storage.objects FOR UPDATE
  TO authenticated
  USING ( bucket_id = 'service-images' );

-- Admin Delete
CREATE POLICY "Admin Delete Service Images"
  ON storage.objects FOR DELETE
  TO authenticated
  USING ( bucket_id = 'service-images' );
