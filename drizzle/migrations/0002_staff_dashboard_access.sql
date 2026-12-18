grant select, update on public.support_requests to authenticated;
grant select on public.site_content to anon;
grant select, insert, update, delete on public.site_content to authenticated;
grant select on public.user_roles to authenticated;

create policy "content_images_admin_insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'content-images' and (select public.has_role((select auth.uid()), 'admin')));
create policy "content_images_admin_update" on storage.objects for update to authenticated
  using (bucket_id = 'content-images' and (select public.has_role((select auth.uid()), 'admin')))
  with check (bucket_id = 'content-images' and (select public.has_role((select auth.uid()), 'admin')));
create policy "content_images_admin_delete" on storage.objects for delete to authenticated
  using (bucket_id = 'content-images' and (select public.has_role((select auth.uid()), 'admin')));