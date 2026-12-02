begin;

create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 2 and 80),
  rating smallint not null check (rating between 1 and 5),
  message text not null check (char_length(btrim(message)) between 10 and 1000),
  created_at timestamptz not null default now(),
  submission_key text not null
);

create index reviews_recent_idx on public.reviews (created_at desc, id desc);
create index reviews_submission_idx on public.reviews (submission_key, created_at desc);

alter table public.reviews enable row level security;
revoke all on public.reviews from public, anon, authenticated, service_role;
grant select, insert on public.reviews to service_role;

create function public.publish_review(
  p_name text,
  p_rating smallint,
  p_message text,
  p_submission_key text
)
returns boolean
language plpgsql
security invoker
set search_path = ''
as $$
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_submission_key, 0));

  if exists (
    select 1 from public.reviews
    where submission_key = p_submission_key
      and created_at > now() - interval '1 minute'
  ) then
    return false;
  end if;

  insert into public.reviews (name, rating, message, submission_key)
  values (p_name, p_rating, p_message, p_submission_key);
  return true;
end;
$$;

revoke all on function public.publish_review(text, smallint, text, text)
  from public, anon, authenticated, service_role;
grant execute on function public.publish_review(text, smallint, text, text) to service_role;

commit;
