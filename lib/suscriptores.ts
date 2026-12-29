// Correos del banner de descuento. Se guardan en la tabla `suscriptores_web` de
// Supabase (la misma base de datos del CRM). Ver docs/suscriptores-supabase.sql.

export function suscriptoresConfigurado() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY);
}

// En la página publicada solo mostramos el banner si ya hay dónde guardar los
// correos. En las vistas previas de Vercel y en local se muestra siempre.
export function mostrarBannerDescuento() {
  return suscriptoresConfigurado() || process.env.VERCEL_ENV !== 'production';
}

export function correoValido(correo: string) {
  return correo.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo);
}

// Devuelve true si el correo es nuevo y false si ya estaba guardado.
export async function guardarSuscriptor(datos: { correo: string; codigo: string; pagina: string }): Promise<boolean> {
  const url = process.env.SUPABASE_URL!.replace(/\/$/, '');
  const key = process.env.SUPABASE_ANON_KEY!;
  const res = await fetch(`${url}/rest/v1/suscriptores_web`, {
    method: 'POST',
    headers: {
      apikey: key,
      // La clave "anon" antigua es un JWT y va también como Bearer; la nueva
      // "publishable" (sb_publishable_...) va solo en apikey.
      ...(key.startsWith('eyJ') ? { Authorization: `Bearer ${key}` } : {}),
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({ correo: datos.correo, codigo: datos.codigo, pagina: datos.pagina }),
    cache: 'no-store',
  });
  // 409 = el correo ya estaba guardado; no es error, solo no se repite.
  if (res.status === 409) return false;
  if (!res.ok) throw new Error(`Supabase respondió ${res.status}: ${await res.text()}`);
  return true;
}
