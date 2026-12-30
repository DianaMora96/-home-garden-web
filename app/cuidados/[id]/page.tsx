import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Bricolage_Grotesque, Nunito } from 'next/font/google';
import { Droplets, MessageCircle, Sun } from 'lucide-react';
import { arboles, piezaPorId, plantas, WHATSAPP } from '@/lib/catalogo';
import { CONSEJOS, LUZ_POR_DEFECTO } from '@/lib/cuidados';
import '../../tienda.css';

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--t-display' });
const body = Nunito({ subsets: ['latin'], weight: ['400', '600', '700', '800'], variable: '--t-body' });

// Una página por árbol o planta. El cliente llega escaneando el QR de la
// tarjetita que va con la entrega (ver /cuidados/tarjetas).
export function generateStaticParams() {
  return [...arboles, ...plantas].map((a) => ({ id: a.id }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const a = piezaPorId((await params).id);
  return {
    title: a ? `Cuidados de tu ${a.nombre} | Home & Garden` : 'Cuidados | Home & Garden',
    robots: { index: false, follow: false },
  };
}

export default async function Cuidados({ params }: { params: Promise<{ id: string }> }) {
  const a = piezaPorId((await params).id);
  if (!a) notFound();

  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Hola Home & Garden, tengo una pregunta sobre el cuidado de mi ${a.nombre} de ${a.altura} m.`)}`;

  return (
    <div className={`tienda ${display.variable} ${body.variable}`}>
      <main className="t-cui">
        <div className="t-cui-wrap">
          <Link href="/" className="t-cui-logo">
            <img src="/brand/HG-logo-horizontal-color.svg" alt="Home & Garden" />
          </Link>

          <header className="t-cui-head">
            {a.foto && (
              <div className="t-cui-foto">
                <img src={a.foto} alt={a.nombre} />
              </div>
            )}
            <div>
              <span className="t-chip">Gracias por adoptarme 🌿</span>
              <h1>Los cuidados de tu {a.nombre}</h1>
              {a.latin && <p className="t-latin">{a.latin}</p>}
              <p className="t-cui-alto">{a.altura} m de alto</p>
            </div>
          </header>

          <section className="t-cui-basicos" aria-label="Luz y riego">
            <div className="t-cui-caja t-cui-luz">
              <Sun size={28} strokeWidth={2.5} aria-hidden="true" />
              <h2>Luz</h2>
              <p>{a.luz ?? LUZ_POR_DEFECTO}</p>
            </div>
            <div className="t-cui-caja t-cui-riego">
              <Droplets size={28} strokeWidth={2.5} aria-hidden="true" />
              <h2>Riego</h2>
              <p>{a.riego}</p>
            </div>
          </section>

          {a.nota && <p className="t-cui-nota">{a.nota}</p>}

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

          <p className="t-cui-pie">
            <Link href="/arboles-de-interior">Ver más árboles del vivero</Link> · homeandgardenpa.com
          </p>
        </div>
      </main>
    </div>
  );
}
