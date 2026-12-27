create table if not exists alerts (
  id text primary key,
  detection_date date not null,
  region text not null,
  latitude double precision not null check (latitude between -90 and 90),
  longitude double precision not null check (longitude between -180 and 180),
  source text not null,
  source_confidence integer check (source_confidence between 0 and 100),
  status text not null default 'New' check (status in ('New','Under Review','Escalated','Dismissed','Needs More Evidence')),
  priority text not null default 'Medium' check (priority in ('High','Medium','Low')),
  priority_score integer not null default 0 check (priority_score between 0 and 100),
  cluster_id text,
  observation_count integer not null default 1,
  has_imagery boolean not null default false,
  summary text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists clusters (
  id text primary key,
  name text not null,
  latitude double precision not null,
  longitude double precision not null,
  radius_km double precision not null,
  priority text not null,
  updated_at timestamptz not null default now()
);

create table if not exists audit_logs (
  id uuid primary key default gen_random_uuid(),
  alert_id text not null references alerts(id),
  reviewer_id text,
  action text not null,
  previous_status text not null,
  new_status text not null,
  reason text,
  reviewer_note text,
  created_at timestamptz not null default now()
);

create index if not exists alerts_region_idx on alerts(region);
create index if not exists alerts_status_idx on alerts(status);
create index if not exists alerts_priority_idx on alerts(priority);
create index if not exists audit_alert_idx on audit_logs(alert_id, created_at desc);

alter table alerts enable row level security;
alter table clusters enable row level security;
alter table audit_logs enable row level security;

create policy "Demo read alerts" on alerts for select using (true);
create policy "Demo read clusters" on clusters for select using (true);
create policy "Demo read audit" on audit_logs for select using (true);
