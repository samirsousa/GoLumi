-- GoLumi: aceite dos termos e consentimento para receber ofertas por e-mail.
-- Os registros são um histórico: o aluno cria e lê os seus, mas ninguém pelo navegador altera ou apaga.

-- Versões publicadas dos termos e da política. A data é a mesma exibida nas páginas.
-- Sem nenhuma versão aqui, ninguém consegue se cadastrar: publique os textos com login antes de abrir as contas.
create table public.terms_versions (
  version date primary key
);

create table public.terms_acceptances (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  version date not null references public.terms_versions (version),
  accepted_at timestamptz not null default now(),
  primary key (user_id, version)
);

-- Cada mudança vira uma linha nova. Vale a última.
create table public.marketing_consents (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  granted boolean not null,
  source text not null default 'profile' check (source in ('signup', 'profile', 'email_link')),
  -- Texto exato do checkbox. Se a tela mudar, mude o padrão em uma migração nova.
  wording text not null default 'Quero receber novidades e ofertas do GoLumi por e-mail.',
  -- Vai no link de descadastro. O navegador não consegue ler.
  unsubscribe_token uuid not null unique default gen_random_uuid(),
  created_at timestamptz not null default now()
);
create index marketing_consents_user on public.marketing_consents (user_id, id desc);

alter table public.terms_versions enable row level security;
alter table public.terms_acceptances enable row level security;
alter table public.marketing_consents enable row level security;

revoke all on public.terms_versions, public.terms_acceptances, public.marketing_consents from anon, authenticated;
grant select on public.terms_versions to anon, authenticated;
grant select, insert (version) on public.terms_acceptances to authenticated;
grant select (id, user_id, granted, source, wording, created_at), insert (granted) on public.marketing_consents
  to authenticated;
grant all on public.terms_versions, public.terms_acceptances, public.marketing_consents to service_role;

create policy "versoes: todos leem" on public.terms_versions for select to anon, authenticated using (true);
create policy "aceite: ler o proprio" on public.terms_acceptances for select to authenticated
  using (user_id = (select auth.uid()));
-- Só a versão em vigor pode ser aceita
create policy "aceite: registrar o proprio" on public.terms_acceptances for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and version = (select max(v.version) from public.terms_versions v)
  );
create policy "ofertas: ler o proprio" on public.marketing_consents for select to authenticated
  using (user_id = (select auth.uid()));
create policy "ofertas: mudar o proprio" on public.marketing_consents for insert to authenticated
  with check (user_id = (select auth.uid()));

-- Cadastro por e-mail: a tela envia { terms_version, marketing } nos metadados do signUp.
-- Sem o aceite da versão em vigor, a conta não é criada.
-- Outros provedores (Google, por exemplo) não enviam isso: a tela pede o aceite logo depois, por needs_terms().
create function public.record_signup_consents() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  current_version date := (select max(version) from public.terms_versions);
begin
  if new.raw_user_meta_data ->> 'terms_version' = current_version::text then
    insert into public.terms_acceptances (user_id, version) values (new.id, current_version);
  elsif coalesce(new.raw_app_meta_data ->> 'provider', 'email') = 'email' then
    raise exception 'terms_not_accepted' using errcode = 'check_violation';
  end if;
  if new.raw_user_meta_data ->> 'marketing' = 'true' then
    insert into public.marketing_consents (user_id, granted, source) values (new.id, true, 'signup');
  end if;
  return new;
end $$;
revoke all on function public.record_signup_consents() from public, anon, authenticated;
create trigger signup_consents after insert on auth.users
  for each row execute function public.record_signup_consents();

-- Verdadeiro quando falta aceitar a versão em vigor (versão nova ou cadastro por outro provedor)
create function public.needs_terms() returns boolean
language sql stable security invoker set search_path = '' as $$
  select not exists (
    select 1 from public.terms_acceptances
    where user_id = (select auth.uid()) and version = (select max(version) from public.terms_versions)
  )
$$;
revoke all on function public.needs_terms() from public, anon;
grant execute on function public.needs_terms() to authenticated;

-- Descadastro pelo link do e-mail, sem login. Não informa se o código existe.
create function public.unsubscribe(token uuid) returns void
language sql security definer set search_path = '' as $$
  insert into public.marketing_consents (user_id, granted, source)
  select m.user_id, false, 'email_link'
  from public.marketing_consents m
  where m.unsubscribe_token = token
    and (select last.granted from public.marketing_consents last
         where last.user_id = m.user_id order by last.id desc limit 1)
$$;
revoke all on function public.unsubscribe(uuid) from public;
grant execute on function public.unsubscribe(uuid) to anon, authenticated;

-- Única lista para enviar ofertas: último consentimento positivo e e-mail confirmado. Só o servidor lê.
create view public.marketing_recipients as
  select u.id as user_id, u.email, c.unsubscribe_token
  from auth.users u
  join lateral (
    select granted, unsubscribe_token from public.marketing_consents
    where user_id = u.id order by id desc limit 1
  ) c on c.granted
  where u.email_confirmed_at is not null;
revoke all on public.marketing_recipients from public, anon, authenticated;
grant select on public.marketing_recipients to service_role;
