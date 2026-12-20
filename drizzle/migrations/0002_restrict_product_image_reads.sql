DROP POLICY IF EXISTS "Public read active product images" ON storage.objects;
CREATE POLICY "Admins read product images"
ON storage.objects
FOR SELECT
TO authenticated
USING (
  bucket_id = 'product-images'::text
  AND (SELECT public.has_role((SELECT auth.uid()), 'admin'::app_role))
);