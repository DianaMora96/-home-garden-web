import type { Metadata } from 'next';
import Link from 'next/link';
import { Bricolage_Grotesque, Nunito } from 'next/font/google';
import { CalendarCheck, Droplets, MessageCircle, Sun } from 'lucide-react';
import { WHATSAPP } from '@/lib/catalogo';
import { CANTIDAD_AGUA, CONSEJOS, LUZ, RIEGO } from '@/lib/cuidados';
import '../tienda.css';

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--t-display' });
const body = Nunito({ subsets: ['latin'], weight: ['400', '600', '700', '800'], variable: '--t-body' });

export const metadata: Metadata = {
  title: 'Cuidados de tu árbol | Home & Garden',
  robots: { index: false, follow: false },
};

// Guía de cuidados única. El cliente llega escaneando el QR de la tarjetita
// que va con la entrega (ver /cuidados/tarjetas). No cambiar esta dirección:
// ya está impresa en las tarjetas.
export default function Cuidados() {
  const mantenimiento = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hola Home & Garden, quiero agendar el mantenimiento mensual de mi árbol.')}`;
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hola Home & Garden, tengo una pregunta sobre el cuidado de mi árbol.')}`;

  return (
    <div className={`tienda ${display.variable} ${body.variable}`}>
      <main className="t-cui">
        <div className="t-cui-wrap">
          <Link href="/" className="t-cui-logo">
            <img src="/brand/HG-logo-horizontal-color.svg" alt="Home & Garden" />
          </Link>

          <header className="t-cui-head t-cui-head-solo">
            <div>
              <span className="t-chip">Gracias por adoptarme 🌿</span>
              <h1>Los cuidados de tu árbol</h1>
              <p className="t-cui-alto">Lo escogimos a mano para ti. Con esto va a estar feliz por muchos años.</p>
            </div>
          </header>

          <section className="t-cui-basicos" aria-label="Luz y riego">
            <div className="t-cui-caja t-cui-luz">
              <Sun size={28} strokeWidth={2.5} aria-hidden="true" />
              <h2>Luz</h2>
              <p>{LUZ}</p>
            </div>
            <div className="t-cui-caja t-cui-riego">
              <Droplets size={28} strokeWidth={2.5} aria-hidden="true" />
              <h2>Riego</h2>
              <p>{RIEGO}</p>
              <p className="t-cui-cantidad">
                <b>¿Cuánta agua?</b> {CANTIDAD_AGUA}
              </p>
            </div>
          </section>

          <section className="t-cui-consejos">
            <h2>Consejos para que esté feliz</h2>
            <ol>
              {CONSEJOS.map((c) => (
                <li key={c.titulo}>
                  <b>{c.titulo}</b>
                  <span>{c.texto}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="t-cui-ayuda">
            <h2>¿Tienes una duda?</h2>
            <p>Escríbenos y te ayudamos. Si puedes, mándanos una foto de cómo se ve.</p>
            <a className="t-btn t-btn-verde t-btn-grande" href={wa} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={20} strokeWidth={2.5} aria-hidden="true" /> Escríbenos por WhatsApp
            </a>
          </section>

          <section className="t-cui-mant">
            <h2>¿Prefieres que lo cuidemos nosotros?</h2>
            <p>Te visitamos una vez al mes para revisar tu árbol, abonarlo, fumigarlo y abrillantar sus hojas.</p>
            <p className="t-cui-precio">Desde B/. 45 al mes</p>
            <a className="t-btn t-btn-sol t-btn-grande" href={mantenimiento} target="_blank" rel="noopener noreferrer">
              <CalendarCheck size={20} strokeWidth={2.5} aria-hidden="true" /> Agendar mantenimiento mensual
            </a>
          </section>

          <p className="t-cui-pie">
            <Link href="/arboles-de-interior">Ver más árboles del vivero</Link> · homeandgardenpa.com
          </p>
        </div>
      </main>
    </div>
  );
}
