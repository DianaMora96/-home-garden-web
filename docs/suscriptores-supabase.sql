-- Tabla para los correos del banner "10% por dejar tu correo" de la página web.
-- Pégalo una sola vez en Supabase > SQL Editor (el mismo proyecto del CRM).

create table if not exists public.suscriptores_web (
  id uuid primary key default gen_random_uuid(),
  correo text not null unique,
  codigo text not null,
  pagina text,
  usado boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.suscriptores_web enable row level security;

-- Permisos de la tabla (los proyectos nuevos de Supabase no los dan solos).
grant insert on public.suscriptores_web to anon;
grant select, update on public.suscriptores_web to authenticated;

-- La página web (sin iniciar sesión) solo puede AGREGAR correos, nunca verlos.
create policy "La web puede agregar suscriptores"
  on public.suscriptores_web for insert
  to anon
  with check (correo ~* '^[^\s@]+@[^\s@]+\.[^\s@]{2,}$' and length(correo) <= 254);

-- El equipo (usuarios del CRM) puede ver la lista y marcar el código como usado.
create policy "Equipo puede ver suscriptores"
  on public.suscriptores_web for select
  to authenticated
  using (true);

create policy "Equipo puede marcar suscriptores"
  on public.suscriptores_web for update
  to authenticated
  using (true);
