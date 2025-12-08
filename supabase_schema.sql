-- Create Posts Table
create table if not exists posts (
  id bigint primary key generated always as identity,
  title text not null,
  description text,
  content text, -- for rich text if needed later
  category text not null,
  date date default current_date,
  gradient text default 'from-blue-500 to-cyan-500',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Services Table
create table if not exists services (
  id bigint primary key generated always as identity,
  title text not null,
  description text not null,
  emoji text,
  bg_color text default 'bg-blue-50',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table posts enable row level security;
alter table services enable row level security;

-- Create Policy: Allow public read access
create policy "Public can view posts" on posts for select using (true);
create policy "Public can view services" on services for select using (true);

-- Create Policy: Allow authenticated users to insert/update/delete (Admin)
create policy "Admin can insert posts" on posts for insert to authenticated with check (true);
create policy "Admin can update posts" on posts for update to authenticated using (true);
create policy "Admin can delete posts" on posts for delete to authenticated using (true);

create policy "Admin can insert services" on services for insert to authenticated with check (true);
create policy "Admin can update services" on services for update to authenticated using (true);
create policy "Admin can delete services" on services for delete to authenticated using (true);
