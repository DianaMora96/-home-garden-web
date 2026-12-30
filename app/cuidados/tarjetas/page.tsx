import type { Metadata } from 'next';
import Link from 'next/link';
import QRCode from 'qrcode';
import { Bricolage_Grotesque, Nunito } from 'next/font/google';
import { arboles, piezaPorId, plantas, SITIO } from '@/lib/catalogo';
import BotonImprimir from './BotonImprimir';
import '../../tienda.css';

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--t-display' });
const body = Nunito({ subsets: ['latin'], weight: ['400', '600', '700', '800'], variable: '--t-body' });

export const metadata: Metadata = {
  title: 'Tarjetas de cuidados para imprimir | Home & Garden',
  robots: { index: false, follow: false },
};

// Página interna para imprimir las tarjetitas que van con cada entrega.
// /cuidados/tarjetas            → todas
// /cuidados/tarjetas?id=olivo-negro-210 → solo esa (se puede repetir ?id=)
export default async function Tarjetas({ searchParams }: { searchParams: Promise<{ id?: string | string[] }> }) {
  const sp = await searchParams;
  const ids = sp.id ? (Array.isArray(sp.id) ? sp.id : [sp.id]) : null;
  const todas = [...arboles, ...plantas];
  const lista = ids ? ids.map(piezaPorId).filter((a) => a !== undefined) : todas;

  const tarjetas = await Promise.all(
    lista.map(async (a) => ({
      a,
      qr: await QRCode.toString(`${SITIO}/cuidados/${a.id}`, { type: 'svg', margin: 0, color: { dark: '#123f24', light: '#ffffff' } }),
    })),
  );

  return (
    <div className={`tienda ${display.variable} ${body.variable}`}>
      <main className="t-tarj">
        <div className="t-tarj-ayuda">
          <h1>Tarjetitas de cuidados</h1>
          <p>
            Cada tarjeta mide 9 × 5.5 cm, como una tarjeta de presentación. Imprímelas en cartulina, recórtalas y pon la de cada árbol en su entrega.
            El cliente escanea el código y ve los cuidados de su árbol.
          </p>
          <div className="t-tarj-acciones">
            <BotonImprimir />
            {ids && (
              <Link className="t-btn t-btn-blanco" href="/cuidados/tarjetas">
                Ver todas
              </Link>
            )}
          </div>
          {!ids && (
            <details className="t-tarj-una">
              <summary>Imprimir solo la de un árbol</summary>
              <ul>
                {todas.map((a) => (
                  <li key={a.id}>
                    <Link href={`/cuidados/tarjetas?id=${a.id}`}>
                      {a.nombre} {a.altura} m{a.vendido ? ' (vendido)' : ''}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </div>

        <div className="t-tarj-hoja">
          {tarjetas.map(({ a, qr }) => (
            <article className="t-tarj-card" key={a.id}>
              <div className="t-tarj-texto">
                <img className="t-tarj-logo" src="/brand/HG-logo-horizontal-color.svg" alt="Home & Garden" />
                <p className="t-tarj-hola">Hola, soy tu</p>
                <h2>{a.nombre}</h2>
                <p className="t-tarj-alto">{a.altura} m</p>
                <p className="t-tarj-cta">Escanéame para ver mis cuidados 🌿</p>
              </div>
              <div className="t-tarj-qr" dangerouslySetInnerHTML={{ __html: qr }} />
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
