import type { Metadata } from 'next';
import Link from 'next/link';
import { Bricolage_Grotesque, Nunito } from 'next/font/google';
import { CalendarCheck, Droplets, GlassWater, MessageCircle, Sun } from 'lucide-react';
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
// que va con la entrega. No cambiar esta dirección: ya está impresa.
export default function Cuidados() {
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hola Home & Garden, tengo una pregunta sobre el cuidado de mi árbol.')}`;
  const mantenimiento = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hola Home & Garden, quiero agendar el mantenimiento mensual de mi árbol.')}`;

  return (
    <div className={`tienda ${display.variable} ${body.variable}`}>
      <main className="t-cui">
        <header className="t-cui-hero">
          <div className="t-cui-hero-in">
            <Link href="/" className="t-cui-logo">
              <img src="/brand/HG-logo-horizontal-color.svg" alt="Home & Garden" />
            </Link>
            <div className="t-cui-hero-grid">
              <div className="t-cui-hero-txt">
                <span className="t-chip t-chip-sol">Gracias por adoptarme 🌿</span>
                <h1>
                  Los cuidados de <span className="t-subrayado">tu árbol</span>
                </h1>
                <p className="t-cui-sub">Lo escogimos a mano para ti. Con esto va a estar feliz por muchos años.</p>
                <nav className="t-cui-saltos" aria-label="Ir a">
                  <a href="#basicos">☀️ Luz y riego</a>
                  <a href="#consejos">🌿 Consejos</a>
                  <a href="#mantenimiento">📅 Mantenimiento</a>
                </nav>
              </div>
              <div className="t-cui-foto">
                <img src="/proyectos/proyecto-1.jpg" alt="Árbol de interior junto a una ventana luminosa" />
                <span className="t-cui-foto-chip">Mucha luz = árbol feliz ☀️</span>
              </div>
            </div>
          </div>
        </header>

        <div className="t-cui-wrap">
          <section id="basicos" className="t-cui-basicos" aria-label="Luz y riego">
            <div className="t-cui-caja t-cui-luz">
              <span className="t-cui-icono"><Sun size={26} strokeWidth={2.5} aria-hidden="true" /></span>
              <h2>Luz</h2>
              <p>{LUZ}</p>
              <p className="t-cui-dato">Junto a una ventana ☀️</p>
            </div>
            <div className="t-cui-caja t-cui-riego">
              <span className="t-cui-icono"><Droplets size={26} strokeWidth={2.5} aria-hidden="true" /></span>
              <h2>Cuándo regar</h2>
              <p>{RIEGO}</p>
              <p className="t-cui-dato">¿Tierra seca? Riega 💧</p>
            </div>
            <div className="t-cui-caja t-cui-agua">
              <span className="t-cui-icono"><GlassWater size={26} strokeWidth={2.5} aria-hidden="true" /></span>
              <h2>¿Cuánta agua?</h2>
              <p>{CANTIDAD_AGUA}</p>
              <p className="t-cui-dato">2 a 2.5 L por riego</p>
            </div>
          </section>

          <section id="consejos" className="t-cui-consejos">
            <h2 className="t-cui-titulo">Consejos para que esté feliz</h2>
            <ol>
              {CONSEJOS.map((c) => (
                <li key={c.titulo}>
                  <b>{c.titulo}</b>
                  <span>{c.texto}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="t-cui-final">
            <div className="t-cui-ayuda">
              <h2>¿Tienes una duda?</h2>
              <p>Escríbenos y te ayudamos. Si puedes, mándanos una foto de cómo se ve.</p>
              <a className="t-btn t-btn-verde t-btn-grande" href={wa} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={20} strokeWidth={2.5} aria-hidden="true" /> Escríbenos por WhatsApp
              </a>
            </div>
            <div id="mantenimiento" className="t-cui-mant">
              <h2>¿Prefieres que lo cuidemos nosotros?</h2>
              <p>Te visitamos una vez al mes para revisar tu árbol, abonarlo, fumigarlo y abrillantar sus hojas.</p>
              <p className="t-cui-precio">Desde B/. 45 al mes</p>
              <a className="t-btn t-btn-sol t-btn-grande" href={mantenimiento} target="_blank" rel="noopener noreferrer">
                <CalendarCheck size={20} strokeWidth={2.5} aria-hidden="true" /> Agendar mantenimiento mensual
              </a>
            </div>
          </section>

          <p className="t-cui-pie">
            <Link href="/arboles-de-interior">Ver más árboles del vivero</Link> · homeandgardenpa.com
          </p>
        </div>
      </main>
    </div>
  );
}
