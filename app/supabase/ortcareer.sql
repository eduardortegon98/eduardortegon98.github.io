create table if not exists public.personal_job_applications (
 id uuid primary key default gen_random_uuid(),
 user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
 notion_page_id text,
 company text not null check (char_length(btrim(company)) between 1 and 200),
 job_title text not null check (char_length(btrim(job_title)) between 1 and 400),
 status text not null default 'Por aplicar' check (status in ('Enviada','Requiere tu acción','Por aplicar','Por verificar','Descartada','Entrevista','Oferta')),
 next_action text not null default '' check (char_length(next_action)<=4000),
 job_url text not null default '' check (char_length(job_url)<=1000),
 applied_on date,
 created_at timestamptz not null default now(),
 unique(user_id,notion_page_id)
);
alter table public.personal_job_applications enable row level security;
revoke all on public.personal_job_applications from public,anon,authenticated;
grant select,insert,update,delete on public.personal_job_applications to authenticated;
create policy personal_job_owner_admin on public.personal_job_applications for all to authenticated
 using (user_id=(select auth.uid()) and (select public.portal_is_admin()))
 with check (user_id=(select auth.uid()) and (select public.portal_is_admin()));
notify pgrst,'reload schema';
