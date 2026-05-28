-- Table commandes boutique
create table if not exists public.commandes (
  id               uuid primary key default gen_random_uuid(),
  client_nom       text not null,
  client_email     text not null,
  client_tel       text,
  produits         jsonb not null default '[]',
  montant_total    integer not null default 0,
  adresse_livraison text not null,
  notes            text,
  statut           text not null default 'en_attente'
                     check (statut in ('en_attente','confirmee','expediee','livree','annulee')),
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

-- RLS : lecture réservée à l'admin (service_role), création ouverte
alter table public.commandes enable row level security;

create policy "Admin peut tout faire"
  on public.commandes
  for all
  using (auth.role() = 'service_role');

create policy "Insertion publique"
  on public.commandes
  for insert
  with check (true);

-- Index
create index if not exists commandes_email_idx on public.commandes(client_email);
create index if not exists commandes_statut_idx on public.commandes(statut);
create index if not exists commandes_created_idx on public.commandes(created_at desc);

-- Trigger updated_at
create or replace function public.set_updated_at()
returns trigger as $$
begin new.updated_at = now(); return new; end;
$$ language plpgsql;

create trigger commandes_updated_at
  before update on public.commandes
  for each row execute procedure public.set_updated_at();
