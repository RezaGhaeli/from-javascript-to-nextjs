-- Café Guestbook: the database setup.
-- 1. Fill in the three policies at the bottom (look for ___).
-- 2. Supabase dashboard -> SQL Editor -> New query -> paste this whole file -> Run.
--    Use the SAME Supabase project as the Lost & Found tutorial.

-- The table -----------------------------------------------------------------
create table reviews (
  id           bigint generated always as identity primary key,
  stars        int not null check (stars between 1 and 5),
  comment      text not null,
  user_id      uuid default auth.uid() references auth.users on delete cascade,
  author_email text default coalesce(auth.jwt() ->> 'email', 'Alex (owner)'),
  created_at   timestamptz not null default now()
);

insert into reviews (stars, comment) values
  (5, 'Best oat latte on campus.'),
  (4, 'Great muffins, a bit busy at noon.');

-- Row Level Security: everything is refused unless a policy allows it.
alter table reviews enable row level security;

-- Grants (the door): logged-out visitors may read; logged-in users may read, add and delete.
grant select on reviews to anon;
grant select, insert, delete on reviews to authenticated;

-- Policies (the locks): YOUR PART. Replace every ___ .
-- Model: supabase/setup.sql in your Lost & Found tutorial project.

-- Anyone (logged in or not) can read every review.
create policy "Anyone can read reviews"
on reviews for select
using (___);

-- Logged-in users can add a review, but only with their own id in user_id.
create policy "Logged-in users can add their own reviews"
on reviews for insert
to authenticated
with check (___);

-- Logged-in users can delete only the reviews they wrote.
create policy "Authors can delete their reviews"
on reviews for delete
to authenticated
using (___);
