import type { Metadata } from 'next';
import Link from 'next/link';
import { Bricolage_Grotesque, Nunito } from 'next/font/google';
import { ArrowLeft, ArrowRight, Sofa } from 'lucide-react';
import Barra, { TIENDA_CUANTO } from '@/components/tienda/Barra';
import BotonWhatsApp from '@/components/tienda/BotonWhatsApp';
import BannerDescuento from '@/components/tienda/BannerDescuento';
import { mostrarBannerDescuento } from '@/lib/suscriptores';
import { TarjetaArbol, TarjetaVendido } from '@/components/tienda/TarjetaArbol';
import { arboles, SITIO, WHATSAPP } from '@/lib/catalogo';
import { CDN, entornoYappy, yappyConfigurado } from '@/lib/yappy';
import '../tienda.css';

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--t-display' });
const body = Nunito({ subsets: ['latin'], weight: ['400', '600', '700', '800'], variable: '--t-body' });

const descripcion =
  'Todos los árboles de interior disponibles en nuestro vivero en Panamá: ficus, olivo negro, pittosporum, helecho japonés y más. Cada árbol es único, con foto, video, altura y precio.';

export const metadata: Metadata = {
  title: { absolute: 'Árboles de interior en Panamá | Home & Garden' },
  description: descripcion,
  alternates: { canonical: '/arboles-de-interior' },
  openGraph: {
    title: 'Árboles de interior en Panamá | Home & Garden',
    description: descripcion,
    url: '/arboles-de-interior',
    siteName: 'Home & Garden Panamá',
    locale: 'es_PA',
    type: 'website',
  },
};

export default function ArbolesDeInterior() {
  const disponibles = arboles.filter((a) => !a.vendido);
  const vendidos = arboles.filter((a) => a.vendido && !a.nuevo);
  const enTienda = arboles.filter((a) => !a.vendido || a.nuevo);
  const activo = yappyConfigurado();
  const cdn = CDN[entornoYappy()];
  const wa = (texto: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;

  const lista = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Árboles de interior disponibles',
    itemListElement: disponibles.map((a, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'Product',
        name: a.nombre,
        description: a.descripcion,
        ...(a.foto ? { image: `${SITIO}${a.foto}` } : {}),
        ...(a.precio != null
          ? { offers: { '@type': 'Offer', price: a.precio, priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: `${SITIO}/arboles-de-interior#${a.id}` } }
          : {}),
      },
    })),
  };

  return (
    <div className={`tienda ${display.variable} ${body.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(lista).replace(/</g, '\\u003c') }} />
      <Barra />

      <main>
        <section className="t-coleccion t-coleccion-pagina" id="coleccion">
          <div className="t-wrap">
            <Link className="t-volver" href="/">
              <ArrowLeft size={16} strokeWidth={2.5} aria-hidden="true" /> Inicio
            </Link>
            <div className="t-seccion-head">
              <span className="t-chip">{disponibles.length} disponibles hoy en el vivero</span>
              <h1>Árboles de interior</h1>
              <p>Los seleccionamos a mano, mes tras mes. Cada uno es una pieza única y muy diferente a los demás: el que elijas no lo va a tener nadie más. Todos necesitan un espacio con buena luz natural.</p>
              <p className="t-medidas">Las medidas son de piso a punta, incluyendo el pote y sus raíces.</p>
              <Link className="t-probar t-probar-banner" href="/prueba-en-tu-espacio">
                <Sofa size={16} strokeWidth={2.5} aria-hidden="true" /> Nuevo: prueba cualquier árbol en una foto de tu espacio
              </Link>
              <Link className="t-probar t-probar-banner t-quiz-link" href="/que-arbol-va-conmigo">
                🌳 ¿No sabes cuál elegir? Haz el quiz y encuentra tu match
              </Link>
            </div>
            <div className="t-grid">
              {enTienda.map((a) => (
                <TarjetaArbol key={a.id} a={a} cdn={cdn} activo={activo} />
              ))}
            </div>
          </div>
        </section>

        {vendidos.length > 0 && (
          <section className="t-vendidos" id="vendidos">
            <div className="t-wrap">
              <div className="t-seccion-head">
                <span className="t-chip t-chip-coral">Vendidos</span>
                <h2>Ya encontraron su hogar</h2>
                <p>Cada pieza es única y no se repite. ¿Te gustó alguna? Escríbenos y buscamos una parecida en el vivero.</p>
              </div>
              <div className="t-vendidos-grid">
                {vendidos.map((a) => (
                  <TarjetaVendido key={a.id} a={a} />
                ))}
              </div>
              <a
                className="t-btn t-btn-verde t-vendidos-cta"
                href={wa('Hola Home & Garden, me gustaría un árbol similar a uno de los vendidos en la tienda.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                Quiero uno parecido <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
              </a>
            </div>
          </section>
        )}

        <section className="t-mas" aria-label="Tienda de plantas en Cuanto">
          <a className="t-wrap t-mas-in" href={TIENDA_CUANTO} target="_blank" rel="noopener noreferrer">
            <div>
              <span className="t-chip t-chip-sol">¿Buscas algo más pequeño?</span>
              <h2>Compra más plantas aquí</h2>
              <p>Palmas, plantas de interior y más de nuestro vivero, listas para enviar a tu hogar.</p>
            </div>
            <span className="t-btn t-btn-sol">
              Ir a la tienda <ArrowRight size={18} strokeWidth={2.5} aria-hidden="true" />
            </span>
          </a>
        </section>
      </main>

      <footer className="t-pie">
        <div className="t-wrap t-pie-in">
          <img src="/brand/HG-logo-horizontal-blanco.svg" alt="Home & Garden, vivero y paisajismo" />
          <p>© {new Date().getFullYear()} Home & Garden Panamá · Pagos seguros con Yappy, ACH y tarjeta</p>
        </div>
      </footer>
      <BotonWhatsApp />
      {mostrarBannerDescuento() && <BannerDescuento />}
    </div>
  );
}
