import { DESCUENTO_BIENVENIDA } from '@/lib/catalogo';
import { correoValido, guardarSuscriptor, suscriptoresConfigurado } from '@/lib/suscriptores';

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { correo?: string; pagina?: string; empresa?: string };

  // Campo trampa para robots: una persona nunca lo llena.
  if (body.empresa) return Response.json({ ok: true, codigo: DESCUENTO_BIENVENIDA.codigo });

  const correo = String(body.correo || '').trim().toLowerCase();
  if (!correoValido(correo)) {
    return Response.json({ error: 'Revisa tu correo, parece que le falta algo.' }, { status: 400 });
  }
  const pagina = String(body.pagina || '/').slice(0, 120);

  if (!suscriptoresConfigurado()) {
    // Vista previa sin base de datos: queda solo en los logs de Vercel.
    console.log(`[suscriptor] (sin base de datos) ${correo} desde ${pagina}`);
    return Response.json({ ok: true, codigo: DESCUENTO_BIENVENIDA.codigo });
  }

  try {
    await guardarSuscriptor({ correo, codigo: DESCUENTO_BIENVENIDA.codigo, pagina });
    console.log(`[suscriptor] ${correo} desde ${pagina}`);
    return Response.json({ ok: true, codigo: DESCUENTO_BIENVENIDA.codigo });
  } catch (e) {
    console.error(`[suscriptor] no se pudo guardar ${correo}:`, e);
    return Response.json({ error: 'No pudimos guardar tu correo. Intenta de nuevo en un momento.' }, { status: 502 });
  }
}
