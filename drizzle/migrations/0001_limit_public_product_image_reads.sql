DROP POLICY IF EXISTS "Public read product images" ON storage.objects;
CREATE POLICY "Public read active product images"
ON storage.objects
FOR SELECT
TO public
USING (
  bucket_id = 'product-images'
  AND EXISTS (
    SELECT 1
    FROM public.products AS p
    WHERE p.is_active = true
      AND storage.objects.name = ANY (p.image_urls)
  )
);