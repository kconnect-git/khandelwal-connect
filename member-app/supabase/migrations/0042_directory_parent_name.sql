-- Directory cards show "S/O <father>" (or D/O for women). If no father is
-- recorded, the mother's name is used instead.
--
--   * list_directory gains gender, parent_name and parent_slot
--     ('father' | 'mother' | null), read from family_relations. These are
--     not paid fields: free and paid viewers both get them.
--   * The return type changes, so drop + recreate. Body otherwise identical
--     to 0036 (paid fields, one filter at a time for free members).
--
-- Re-runnable.

begin;

drop function if exists list_directory(text, text, text, text, text, int, int);

create function list_directory(
  p_search text default null,
  p_state text default null,
  p_city text default null,
  p_gotra text default null,
  p_occupation text default null,
  p_limit int default 20,
  p_offset int default 0
)
returns table (
  id uuid,
  full_name text,
  gotra text,
  native_place text,
  current_city text,
  current_state text,
  member_code text,
  profile_photo_url text,
  occupation_type text,
  job_title text,
  company_name text,
  has_paid_badge boolean,
  gender text,
  parent_name text,
  parent_slot text,
  total_count bigint
)
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  v_me uuid;
  v_full boolean;
  v_filters int;
begin
  if not is_approved_member() then
    return;
  end if;
  select p.id into v_me from people p where p.auth_user_id = auth.uid();
  v_full := coalesce(is_admin() or has_service_access(v_me, 'directory'), false);

  v_filters := (nullif(trim(p_state), '') is not null)::int
             + (nullif(trim(p_city), '') is not null)::int
             + (nullif(trim(p_gotra), '') is not null)::int
             + (nullif(trim(p_occupation), '') is not null)::int;
  if not v_full and v_filters > 1 then
    raise exception using
      errcode = 'KCL02',
      message = 'Combining filters is part of Directory access. Use one filter at a time.';
  end if;

  return query
  select p.id, p.full_name, p.gotra, p.native_place, p.current_city, p.current_state,
         p.member_code, p.profile_photo_url,
         p.occupation_type,
         case when v_full then p.job_title end,
         case when v_full then p.company_name end,
         has_paid_badge(p.id),
         p.gender,
         par.related_name,
         par.slot,
         count(*) over ()
  from people p
  left join lateral (
    select r.related_name, r.slot
    from family_relations r
    where r.person_id = p.id
      and r.slot in ('father', 'mother')
      and nullif(trim(r.related_name), '') is not null
    order by (r.slot = 'father') desc
    limit 1
  ) par on true
  where p.member_status = 'approved'
    and (p_search is null or length(trim(p_search)) = 0
         or p.full_name ilike '%' || p_search || '%')
    and (p_state is null or p.current_state ilike p_state)
    and (p_city is null or p.current_city ilike p_city)
    and (p_gotra is null or p.gotra ilike p_gotra)
    and (p_occupation is null or p.occupation_type = p_occupation)
  order by p.full_name asc, p.id asc
  limit least(greatest(coalesce(p_limit, 20), 1), 50)
  offset greatest(coalesce(p_offset, 0), 0);
end;
$$;

revoke all on function list_directory(text, text, text, text, text, int, int) from public;
grant execute on function list_directory(text, text, text, text, text, int, int) to authenticated;
revoke execute on function list_directory(text, text, text, text, text, int, int) from anon;

commit;

-- ================================================================
-- verification
-- ================================================================
-- select has_function_privilege('anon', 'list_directory(text,text,text,text,text,int,int)', 'execute'),
--        has_function_privilege('authenticated', 'list_directory(text,text,text,text,text,int,int)', 'execute');
--   -- false, true
-- await supabase.rpc('list_directory', {})   -- rows carry gender, parent_name, parent_slot
