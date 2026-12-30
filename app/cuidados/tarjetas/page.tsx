import type { Metadata } from 'next';
import QRCode from 'qrcode';
import { Bricolage_Grotesque, Nunito } from 'next/font/google';
import { SITIO } from '@/lib/catalogo';
import BotonImprimir from './BotonImprimir';
import '../../tienda.css';

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--t-display' });
const body = Nunito({ subsets: ['latin'], weight: ['400', '600', '700', '800'], variable: '--t-body' });

export const metadata: Metadata = {
  title: 'Tarjetas de cuidados para imprimir | Home & Garden',
  robots: { index: false, follow: false },
};

// Página interna para imprimir la tarjetita que va con cada entrega. Es la
// misma para todos los árboles: el QR lleva a la guía única /cuidados.
const POR_HOJA = 10;

export default async function Tarjetas() {
  const qr = await QRCode.toString(`${SITIO}/cuidados`, { type: 'svg', margin: 0, color: { dark: '#123f24', light: '#ffffff' } });

  return (
    <div className={`tienda ${display.variable} ${body.variable}`}>
      <main className="t-tarj">
        <div className="t-tarj-ayuda">
          <h1>Tarjetitas de cuidados</h1>
          <p>
            La misma tarjeta para todos los árboles. Cada una mide 9 × 5.5 cm, como una tarjeta de presentación: salen {POR_HOJA} por hoja.
            Imprímelas en cartulina, recórtalas y pon una en cada entrega. El cliente escanea el código y ve la guía de cuidados.
          </p>
          <div className="t-tarj-acciones">
            <BotonImprimir />
          </div>
        </div>

        <div className="t-tarj-hoja">
          {Array.from({ length: POR_HOJA }, (_, i) => (
            <article className="t-tarj-card" key={i}>
              <div className="t-tarj-texto">
                <img className="t-tarj-logo" src="/brand/HG-logo-horizontal-color.svg" alt="Home & Garden" />
                <p className="t-tarj-hola">Gracias por adoptarme 🌿</p>
                <h2>Mis cuidados</h2>
                <p className="t-tarj-cta">Escanéame para ver cómo cuidarme</p>
              </div>
              <div className="t-tarj-qr" dangerouslySetInnerHTML={{ __html: qr }} />
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
