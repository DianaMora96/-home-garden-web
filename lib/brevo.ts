// Brevo (antes Sendinblue): manda el correo con el código y guarda al cliente en
// la lista de novedades, para luego enviarle árboles, plantas y potes nuevos.
// Variables en Vercel: BREVO_API_KEY, BREVO_LISTA_ID (número de la lista) y
// BREVO_REMITENTE (correo verificado en Brevo desde el que sale el mensaje).
import { DESCUENTO_BIENVENIDA, SITIO, WHATSAPP } from '@/lib/catalogo';

const API = 'https://api.brevo.com/v3';

export function brevoConfigurado() {
  return Boolean(process.env.BREVO_API_KEY && process.env.BREVO_REMITENTE);
}

async function llamar(ruta: string, body: unknown) {
  const res = await fetch(`${API}${ruta}`, {
    method: 'POST',
    headers: { 'api-key': process.env.BREVO_API_KEY!, 'Content-Type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(body),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error(`Brevo ${ruta} respondió ${res.status}: ${await res.text()}`);
}

export async function agregarALista(correo: string) {
  const lista = Number(process.env.BREVO_LISTA_ID);
  await llamar('/contacts', { email: correo, updateEnabled: true, ...(lista ? { listIds: [lista] } : {}) });
}

export async function enviarCodigo(correo: string) {
  const { codigo, porcentaje } = DESCUENTO_BIENVENIDA;
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hola Home & Garden, quiero usar mi código ${codigo} del ${porcentaje}% en mi primera compra.`)}`;
  const htmlContent = `<!DOCTYPE html><html><body style="margin:0;background:#fbfdf7;font-family:Arial,sans-serif;color:#123f24">
<div style="max-width:520px;margin:0 auto;padding:32px 24px">
  <img src="${SITIO}/icon.png" width="56" height="56" alt="Home &amp; Garden" style="display:block;margin-bottom:16px">
  <h1 style="font-size:26px;margin:0 0 12px">¡Bienvenido a Home &amp; Garden! 🌿</h1>
  <p style="font-size:16px;line-height:1.5;margin:0 0 20px">Gracias por dejarnos tu correo. Este es tu código de ${porcentaje}% de descuento para tu primera compra:</p>
  <div style="background:#ffd447;border:2px dashed #123f24;border-radius:16px;padding:18px;text-align:center;font-size:28px;font-weight:bold;letter-spacing:2px;margin:0 0 20px">${codigo}</div>
  <p style="font-size:16px;line-height:1.5;margin:0 0 24px">Escríbenos por WhatsApp con tu código antes de pagar y te aplicamos el descuento.</p>
  <p style="margin:0 0 28px"><a href="${wa}" style="display:inline-block;background:#2a9446;color:#fff;text-decoration:none;font-weight:bold;padding:14px 26px;border-radius:999px;border:2px solid #123f24">Usar mi código por WhatsApp</a></p>
  <p style="font-size:14px;line-height:1.5;color:#46604f;margin:0">Mira los árboles de esta semana en <a href="${SITIO}/arboles-de-interior" style="color:#2a9446">${SITIO.replace(/^https?:\/\//, '')}</a>. Te avisaremos cuando lleguen árboles, plantas y potes nuevos.</p>
</div></body></html>`;
  await llamar('/smtp/email', {
    sender: { name: 'Home & Garden Panamá', email: process.env.BREVO_REMITENTE },
    to: [{ email: correo }],
    subject: `Tu código de ${porcentaje}% de descuento 🌿`,
    htmlContent,
  });
}
