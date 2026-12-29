GRANT INSERT ON public.support_requests TO anon, authenticated;
GRANT ALL ON public.support_requests TO service_role;

DROP POLICY IF EXISTS "public_submit_request" ON public.support_requests;
CREATE POLICY "public_submit_request"
ON public.support_requests
FOR INSERT
TO anon, authenticated
WITH CHECK (consent = true);