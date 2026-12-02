create table public.telephony_events (
  call_sid text primary key check (call_sid ~ '^CA[0-9a-fA-F]{32}$'),
  response_xml text not null,
  created_at timestamptz not null default now()
);
alter table public.telephony_events enable row level security;
revoke all on public.telephony_events from public, anon, authenticated;
grant select, insert on public.telephony_events to service_role;