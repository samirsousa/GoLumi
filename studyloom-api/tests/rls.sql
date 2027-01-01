-- Teste das regras de acesso em um Postgres comum. Imita o que o Supabase já traz pronto (papéis e auth.uid).
\set ON_ERROR_STOP on
create role anon nologin; create role authenticated nologin; create role service_role nologin bypassrls;
create schema auth;
create table auth.users (id uuid primary key);
create function auth.uid() returns uuid language sql stable as
  $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
grant usage on schema auth, public to anon, authenticated, service_role;
-- O Supabase libera tudo por padrão nas tabelas novas. O teste repete isso para provar que a migração fecha.
alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;
\i /api/supabase/migrations/0001_inicial.sql

insert into auth.users values ('00000000-0000-0000-0000-00000000000a'), ('00000000-0000-0000-0000-00000000000b');

create function public.deny(cmd text) returns void language plpgsql as $$
begin
  begin
    execute cmd;
  exception when insufficient_privilege or check_violation then
    raise notice 'ok   negado: %', cmd;
    return;
  end;
  raise exception 'FALHA, deveria negar: %', cmd;
end $$;
create function public.same(label text, got anyelement, want anyelement) returns void language plpgsql as $$
begin
  if got is distinct from want then raise exception 'FALHA %: veio %, esperado %', label, got, want; end if;
  raise notice 'ok   %', label;
end $$;

-- Aluno A
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
insert into profiles (user_id, display_name) values (auth.uid(), 'Ana');
insert into progress (user_id, state) values (auth.uid(), '{"totalXp":10}')
  on conflict (user_id) do update set state = excluded.state;
insert into progress (user_id, state) values (auth.uid(), '{"totalXp":20}')
  on conflict (user_id) do update set user_id = excluded.user_id, state = excluded.state;
insert into question_reports (question_id, reason) values ('tra-001', 'Gabarito errado');
select same('A salva e atualiza o progresso', (select (state->>'totalXp')::int from progress), 20);
select same('A sem pagamento nao e Pro', is_pro(), false);
select deny($$insert into subscriptions (user_id, plan, status, paid_until) values (auth.uid(), 'annual', 'active', now() + interval '1 year')$$);
select deny($$update subscriptions set paid_until = now() + interval '9 years'$$);
select deny($$select * from payment_events$$);
select deny($$insert into profiles (user_id) values ('00000000-0000-0000-0000-00000000000b')$$);
select deny($$update progress set user_id = '00000000-0000-0000-0000-00000000000b'$$);
select deny($$insert into question_reports (user_id, question_id, reason) values ('00000000-0000-0000-0000-00000000000b', 'x', 'y')$$);
select deny($$update progress set state = '[]'$$);
select deny($$insert into question_reports (question_id, reason, note) values ('x', 'y', repeat('a', 501))$$);

-- Aluno B não enxerga nem altera nada de A
set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000b';
select same('B nao ve perfil de A', (select count(*) from profiles), 0::bigint);
select same('B nao ve progresso de A', (select count(*) from progress), 0::bigint);
select same('B nao ve avisos de A', (select count(*) from question_reports), 0::bigint);
update progress set state = '{}'; delete from progress; delete from profiles;

-- Visitante sem login
set role anon; set request.jwt.claim.sub = '';
select deny($$select * from profiles$$); select deny($$select * from progress$$);
select deny($$select * from subscriptions$$); select deny($$select public.is_pro()$$);

-- Servidor confirma o pagamento de A
set role service_role;
select same('dados de A intactos', (select count(*) from progress where state->>'totalXp' = '20'), 1::bigint);
insert into subscriptions (user_id, plan, status, paid_until)
  values ('00000000-0000-0000-0000-00000000000a', 'monthly', 'canceled', now() + interval '5 days');
insert into payment_events values ('evt_1', 'PAYMENT_RECEIVED', '{}');
insert into payment_events values ('evt_1', 'PAYMENT_RECEIVED', '{}') on conflict do nothing;
select same('aviso repetido conta uma vez', (select count(*) from payment_events), 1::bigint);
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
select same('cancelou, mas o periodo pago vale', is_pro(), true);
set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000b';
select same('B continua sem Pro', is_pro(), false);
set role service_role; update subscriptions set paid_until = now() - interval '1 second';
set role authenticated; set request.jwt.claim.sub = '00000000-0000-0000-0000-00000000000a';
select same('periodo vencido encerra o Pro', is_pro(), false);

-- Excluir a conta apaga tudo (LGPD)
reset role; delete from auth.users where id = '00000000-0000-0000-0000-00000000000a';
select same('conta excluida leva os dados', (select count(*) from profiles) + (select count(*) from progress)
  + (select count(*) from subscriptions) + (select count(*) from question_reports), 0::bigint);
select same('toda tabela publica tem RLS', (select count(*) from pg_class where relnamespace = 'public'::regnamespace
  and relkind = 'r' and not relrowsecurity), 0::bigint);
\echo TODOS OS TESTES PASSARAM
