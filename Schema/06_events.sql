-- =====================================================================
-- 06. EVENTS — anonymous visit and funnel counts (FA-031)
-- =====================================================================
-- Write-only from the browser. No user id, no IP, no cookie, no stored
-- visitor id: a row says that something happened on a path, nothing about
-- who did it. Nobody can read the table through the API (no select policy);
-- the owner reads it in the SQL editor.
--
-- Idempotent. Depends on nothing else in Schema/.

create table if not exists events (
  id        uuid        primary key default gen_random_uuid(),
  at        timestamptz not null default now(),
  name      text        not null check (name in (
              'page_view',     -- any route was shown
              'guest_start',   -- /try created a guest account
              'guest_fail',    -- /try could not (anonymous sign-ins off, rate limit)
              'timer_start',   -- a session was started
              'signup',        -- a new account was created on /signup
              'guest_saved'    -- a guest turned their trial into an account
            )),
  path      text        check (char_length(path) <= 200),
  source    text        check (char_length(source) <= 100),  -- utm_source or referrer host
  is_guest  boolean     not null default false
);

create index if not exists events_at on events (at desc);

alter table events enable row level security;

revoke all on events from anon, authenticated;
grant insert on events to anon, authenticated;

drop policy if exists "anyone can log an event" on events;
create policy "anyone can log an event" on events
  for insert to anon, authenticated
  with check (true);

-- Reading it (SQL editor):
--   select name, count(*) from events where at > now() - interval '7 days' group by 1 order by 2 desc;
--   select source, count(*) from events where name = 'page_view' and path = '/about'
--     and at > now() - interval '7 days' group by 1 order by 2 desc;
