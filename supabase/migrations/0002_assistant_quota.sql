-- Garage64: limite diário de perguntas ao Assistant. Rodar uma vez no SQL Editor, depois da 0001.

create table if not exists public.assistant_usage (
  user_id uuid not null references auth.users(id) on delete cascade,
  day date not null,
  count integer not null default 0,
  primary key (user_id, day)
);

-- Sem policy e sem grant: ninguém lê nem escreve pela API, só a função abaixo.
alter table public.assistant_usage enable row level security;
revoke all on public.assistant_usage from anon, authenticated;

-- Conta uma pergunta e devolve false quando o limite do dia (UTC) acabou. Os limites ficam aqui dentro
-- pra quem chama não poder escolher. O teto global existe porque criar usuário anônimo é grátis.
create or replace function public.consume_assistant_quota()
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  per_user constant integer := 30;
  global_limit constant integer := 500;
  caller uuid := auth.uid();
  today date := (now() at time zone 'utc')::date;
  total integer;
  mine integer;
begin
  if caller is null then
    return false;
  end if;

  -- chamadas simultâneas esperam a vez, senão passariam juntas do teto global
  perform pg_advisory_xact_lock(hashtext('garage64.assistant_quota'));

  select coalesce(sum(u.count), 0) into total from public.assistant_usage u where u.day = today;
  if total >= global_limit then
    return false;
  end if;

  insert into public.assistant_usage as u (user_id, day, count)
  values (caller, today, 1)
  on conflict (user_id, day) do update set count = u.count + 1 where u.count < per_user
  returning u.count into mine;

  return mine is not null;
end;
$$;

revoke execute on function public.consume_assistant_quota() from public, anon;
grant execute on function public.consume_assistant_quota() to authenticated;
