-- Lost & Found: everything the database needs, in one run.
-- Supabase dashboard -> SQL Editor -> New query -> paste this whole file -> Run.

-- 1. The table ------------------------------------------------------------
create table items (
  id          bigint generated always as identity primary key,
  title       text not null,
  location    text not null,
  returned    boolean not null default false,
  user_id     uuid default auth.uid() references auth.users on delete cascade,
  owner_email text default coalesce(auth.jwt() ->> 'email', 'front desk'),
  created_at  timestamptz not null default now()
);

insert into items (title, location, returned) values
  ('Blue water bottle', 'Library, 2nd floor', false),
  ('Black umbrella', 'Cafeteria entrance', false),
  ('Student card (A. Chen)', 'Room A1470', true);

-- 2. Turn on Row Level Security: from now on every action is refused
--    unless a policy below allows it.
alter table items enable row level security;

-- 3. Grants (the door): which roles may use the table and which actions.
--    anon = logged-out visitors, authenticated = logged-in users.
grant select on items to anon;
grant select, insert, update, delete on items to authenticated;

-- 4. Policies (the locks): which ROWS each action may touch.
create policy "Anyone can read items"
on items for select
using (true);

create policy "Logged-in users can post their own items"
on items for insert
to authenticated
with check (auth.uid() = user_id);

create policy "Owners can update their items"
on items for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "Owners can delete their items"
on items for delete
to authenticated
using (auth.uid() = user_id);
