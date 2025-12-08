-- Create the 'blog-images' bucket
insert into storage.buckets (id, name, public)
values ('blog-images', 'blog-images', true)
on conflict (id) do nothing;

-- Policy: Allow public to view images
create policy "Public Access"
  on storage.objects for select
  using ( bucket_id = 'blog-images' );

-- Policy: Allow authenticated users (Admin) to upload images
create policy "Admin Upload"
  on storage.objects for insert
  to authenticated
  with check ( bucket_id = 'blog-images' );

-- Policy: Allow authenticated users (Admin) to update/delete images (optional but good)
create policy "Admin Update"
  on storage.objects for update
  to authenticated
  using ( bucket_id = 'blog-images' );

create policy "Admin Delete"
  on storage.objects for delete
  to authenticated
  using ( bucket_id = 'blog-images' );
