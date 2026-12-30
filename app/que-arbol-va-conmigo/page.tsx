import type { Metadata } from 'next';
import Link from 'next/link';
import { Bricolage_Grotesque, Nunito } from 'next/font/google';
import { ArrowLeft } from 'lucide-react';
import Barra from '@/components/tienda/Barra';
import BotonWhatsApp from '@/components/tienda/BotonWhatsApp';
import Quiz from '@/components/tienda/Quiz';
import { piezasQuiz } from '@/lib/quiz';
import { WHATSAPP } from '@/lib/catalogo';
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

export default function QueArbolVaConmigo() {
  const lista = piezasQuiz();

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
