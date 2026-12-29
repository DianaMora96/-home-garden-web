import type { Metadata } from 'next';
import Link from 'next/link';
import { Bricolage_Grotesque, Nunito } from 'next/font/google';
import { ArrowLeft } from 'lucide-react';
import Barra from '@/components/tienda/Barra';
import BotonWhatsApp from '@/components/tienda/BotonWhatsApp';
import Probador, { type ArbolProbador } from '@/components/tienda/Probador';
import { todasLasPiezas } from '@/lib/catalogo';
import '../tienda.css';
import './probador.css';

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--t-display' });
const body = Nunito({ subsets: ['latin'], weight: ['400', '600', '700', '800'], variable: '--t-body' });

const descripcion =
  'Toma una foto de tu sala o tu rincón favorito y mira cómo se ve el árbol de interior antes de comprarlo. Gratis, desde el celular y sin instalar nada.';

export const metadata: Metadata = {
  title: { absolute: 'Prueba el árbol en tu espacio | Home & Garden' },
  description: descripcion,
  alternates: { canonical: '/prueba-en-tu-espacio' },
  openGraph: {
    title: 'Prueba el árbol en tu espacio | Home & Garden',
    description: descripcion,
    url: '/prueba-en-tu-espacio',
    siteName: 'Home & Garden Panamá',
    locale: 'es_PA',
    type: 'website',
  },
};

export default async function PruebaEnTuEspacio({ searchParams }: { searchParams: Promise<{ arbol?: string | string[] }> }) {
  const { arbol } = await searchParams;
  const lista: ArbolProbador[] = todasLasPiezas
    .filter((a) => !a.vendido && a.recorte)
    .map((a) => ({ id: a.id, nombre: a.nombre, altura: a.altura, precio: a.precio, recorte: a.recorte! }));

  return (
    <div className={`tienda ${display.variable} ${body.variable}`}>
      <Barra />
      <main>
        <section className="t-coleccion t-coleccion-pagina pr-pagina">
          <div className="t-wrap">
            <Link className="t-volver" href="/arboles-de-interior">
              <ArrowLeft size={16} strokeWidth={2.5} aria-hidden="true" /> Árboles de interior
            </Link>
            <div className="t-seccion-head">
              <span className="t-chip t-chip-sol">Nuevo · Gratis desde tu celular</span>
              <h1>Prueba el árbol en tu espacio</h1>
              <p>Toma una foto de tu sala, tu oficina o ese rincón vacío, elige un árbol y muévelo con el dedo hasta dejarlo donde lo quieres. Así ves cómo se va a ver antes de llevártelo.</p>
            </div>
            <Probador arboles={lista} inicial={typeof arbol === 'string' ? arbol : undefined} />
          </div>
        </section>
      </main>
      <footer className="t-pie">
        <div className="t-wrap t-pie-in">
          <img src="/brand/HG-logo-horizontal-blanco.svg" alt="Home & Garden, vivero y paisajismo" />
          <p>© {new Date().getFullYear()} Home & Garden Panamá · Pagos seguros con Yappy, ACH y tarjeta</p>
        </div>
      </footer>
      <BotonWhatsApp />
    </div>
  );
}
