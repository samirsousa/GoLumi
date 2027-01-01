-- Studyloom: contas, progresso, assinatura e avisos de erro.
-- Toda tabela tem RLS. O navegador usa a chave pública e só enxerga as próprias linhas.
-- Assinatura e eventos de pagamento só são gravados pelo servidor (service_role).

create table public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default 'Concurseiro' check (char_length(display_name) between 1 and 24),
  career_id text not null default 'tj-pb-analista' check (char_length(career_id) <= 40),
  created_at timestamptz not null default now()
);

-- Cópia do estado do app. XP e ofensiva vêm do navegador, então NÃO servem para ranking nem para liberar o Pro.
create table public.progress (
  user_id uuid primary key references auth.users (id) on delete cascade,
  state jsonb not null check (jsonb_typeof(state) = 'object' and pg_column_size(state) < 1000000),
  updated_at timestamptz not null default now()
);

create table public.subscriptions (
  user_id uuid primary key references auth.users (id) on delete cascade,
  plan text not null check (plan in ('annual', 'monthly')),
  status text not null check (status in ('pending', 'active', 'overdue', 'canceled')),
  -- O acesso pago vale até esta data, mesmo depois do cancelamento
  paid_until timestamptz,
  provider_subscription_id text unique,
  updated_at timestamptz not null default now()
);

-- O id do evento é a chave: o mesmo aviso de pagamento recebido duas vezes só é processado uma
create table public.payment_events (
  id text primary key,
  type text not null,
  payload jsonb not null,
  received_at timestamptz not null default now()
);

create table public.question_reports (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  question_id text not null check (char_length(question_id) <= 60),
  reason text not null check (char_length(reason) <= 60),
  note text not null default '' check (char_length(note) <= 500),
  created_at timestamptz not null default now()
);
create index question_reports_user on public.question_reports (user_id);

alter table public.profiles enable row level security;
alter table public.progress enable row level security;
alter table public.subscriptions enable row level security;
alter table public.payment_events enable row level security;
alter table public.question_reports enable row level security;

-- Começa sem nenhum acesso e libera só o necessário
revoke all on public.profiles, public.progress, public.subscriptions, public.payment_events, public.question_reports
  from anon, authenticated;
grant select, insert, delete on public.profiles, public.progress to authenticated;
grant update (display_name, career_id) on public.profiles to authenticated;
grant update (user_id, state) on public.progress to authenticated;
grant select on public.subscriptions to authenticated;
grant select on public.question_reports to authenticated;
grant insert (question_id, reason, note) on public.question_reports to authenticated;
grant all on public.profiles, public.progress, public.subscriptions, public.payment_events, public.question_reports
  to service_role;

create policy "perfil: o proprio" on public.profiles for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "progresso: o proprio" on public.progress for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "assinatura: ler a propria" on public.subscriptions for select to authenticated
  using (user_id = (select auth.uid()));
create policy "avisos: ler os proprios" on public.question_reports for select to authenticated
  using (user_id = (select auth.uid()));
create policy "avisos: criar os proprios" on public.question_reports for insert to authenticated
  with check (user_id = (select auth.uid()));

create function public.touch_updated_at() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;
create trigger progress_touch before insert or update on public.progress
  for each row execute function public.touch_updated_at();

-- Única fonte para liberar o Pro
create function public.is_pro() returns boolean
language sql stable security invoker set search_path = '' as $$
  select exists (
    select 1 from public.subscriptions
    where user_id = (select auth.uid()) and paid_until > now()
  )
$$;
revoke all on function public.is_pro() from public, anon;
grant execute on function public.is_pro() to authenticated;
