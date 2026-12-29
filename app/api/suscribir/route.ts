import { DESCUENTO_BIENVENIDA } from '@/lib/catalogo';
import { agregarALista, brevoConfigurado, enviarCodigo } from '@/lib/brevo';
import { correoValido, guardarSuscriptor, suscriptoresConfigurado } from '@/lib/suscriptores';

// Respuesta al navegador:
// - { enviado: true }            el código se mandó a su correo (no se muestra en pantalla)
// - { enviado: false, codigo }   no hay envío de correos configurado: se muestra en pantalla
export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { correo?: string; pagina?: string; empresa?: string };
  const { codigo } = DESCUENTO_BIENVENIDA;

  // Campo trampa para robots: una persona nunca lo llena.
  if (body.empresa) return Response.json({ ok: true, enviado: true });

  const correo = String(body.correo || '').trim().toLowerCase();
  if (!correoValido(correo)) {
    return Response.json({ error: 'Revisa tu correo, parece que le falta algo.' }, { status: 400 });
  }
  const pagina = String(body.pagina || '/').slice(0, 120);

  let nuevo = true;
  if (suscriptoresConfigurado()) {
    try {
      nuevo = await guardarSuscriptor({ correo, codigo, pagina });
    } catch (e) {
      // El cliente igual recibe su código; el correo queda en los logs de Vercel
      // para no perderlo.
      console.error(`[suscriptor] NO GUARDADO ${correo} desde ${pagina}:`, e);
      return Response.json({ ok: true, enviado: false, codigo });
    }
  } else {
    console.log(`[suscriptor] (sin base de datos) ${correo} desde ${pagina}`);
  }

  if (!brevoConfigurado()) return Response.json({ ok: true, enviado: false, codigo });

  // Si ya estaba, no le mandamos otro correo (evita que alguien llene buzones ajenos).
  if (!nuevo) return Response.json({ ok: true, enviado: true, yaEstaba: true });

  try {
    await agregarALista(correo);
  } catch (e) {
    console.error(`[brevo] no se pudo agregar ${correo} a la lista:`, e);
  }
  try {
    await enviarCodigo(correo);
    console.log(`[suscriptor] ${correo} desde ${pagina}: código enviado`);
    return Response.json({ ok: true, enviado: true });
  } catch (e) {
    // Si el correo falla, que el cliente no se quede sin su código.
    console.error(`[brevo] no se pudo enviar el código a ${correo}:`, e);
    return Response.json({ ok: true, enviado: false, codigo });
  }
}
