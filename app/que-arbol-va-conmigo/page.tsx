import type { Metadata } from 'next';
import Link from 'next/link';
import { Bricolage_Grotesque, Nunito } from 'next/font/google';
import { ArrowLeft } from 'lucide-react';
import Barra from '@/components/tienda/Barra';
import BotonWhatsApp from '@/components/tienda/BotonWhatsApp';
import Quiz, { type PiezaQuiz } from '@/components/tienda/Quiz';
import { type Arbol, todasLasPiezas, WHATSAPP } from '@/lib/catalogo';
import '../tienda.css';

const display = Bricolage_Grotesque({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--t-display' });
const body = Nunito({ subsets: ['latin'], weight: ['400', '600', '700', '800'], variable: '--t-body' });

const descripcion = 'Responde 4 preguntas divertidas sobre tu espacio y te decimos qué árbol de interior de nuestro vivero va contigo.';

export const metadata: Metadata = {
  title: { absolute: '¿Qué árbol va con tu espacio? Quiz | Home & Garden' },
  description: descripcion,
  alternates: { canonical: '/que-arbol-va-conmigo' },
  openGraph: { title: '¿Qué árbol va con tu espacio?', description: descripcion, url: '/que-arbol-va-conmigo', siteName: 'Home & Garden Panamá', locale: 'es_PA', type: 'website' },
};

// Estilo de cada pieza para el quiz, a partir del catálogo.
function estilo(a: Arbol): PiezaQuiz['estilo'] {
  if (/helecho|palma|dracaena|lorito/.test(a.id)) return 'tropical';
  if (/grande|aterciopelada|triangular|alargada|compacto|densa|ficus de copa|gran formato/i.test(a.etiqueta)) return 'grande';
  return 'fina';
}

export default function QueArbolVaConmigo() {
  const lista: PiezaQuiz[] = todasLasPiezas
    .filter((a) => !a.vendido)
    .map((a) => ({
      id: a.id,
      nombre: a.nombre,
      altura: Number(a.altura),
      foto: a.foto,
      precio: a.precio,
      estilo: estilo(a),
      aguaFrecuente: /constante|frecuente/i.test(a.riego),
      pocaLuz: /poca/i.test(a.luz ?? ''),
      probar: Boolean(a.recorte),
    }));

  return (
    <div className={`tienda ${display.variable} ${body.variable}`}>
      <Barra />
      <main className="t-quiz">
        <div className="t-wrap">
          <Link className="t-volver" href="/arboles-de-interior">
            <ArrowLeft size={16} strokeWidth={2.5} aria-hidden="true" /> Árboles de interior
          </Link>
          <div className="t-quiz-head">
            <span className="t-chip t-chip-coral">Quiz · 30 segundos</span>
            <h1>¿Qué árbol va con tu espacio?</h1>
            <p>4 preguntas y te decimos cuál de nuestros árboles es tu match. 🌳💚</p>
          </div>
          <Quiz lista={lista} whatsapp={WHATSAPP} />
        </div>
      </main>
      <BotonWhatsApp />
    </div>
  );
}
