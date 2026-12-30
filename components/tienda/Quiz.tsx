'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, RotateCcw, Sofa } from 'lucide-react';
import { type PiezaQuiz, recomendar } from '@/lib/quiz';


type Opcion = { valor: string; emoji: string; titulo: string; texto: string };
type Pregunta = { clave: 'luz' | 'alto' | 'estilo' | 'agua'; titulo: string; opciones: Opcion[] };

const PREGUNTAS: Pregunta[] = [
  {
    clave: 'luz',
    titulo: '¿Cuánta luz entra donde lo vas a poner?',
    opciones: [
      { valor: 'mucha', emoji: '☀️', titulo: 'Muchísima', texto: 'Ventanal grande, entra el sol un rato' },
      { valor: 'media', emoji: '🌤️', titulo: 'Bastante', texto: 'Cerca de una ventana, claro todo el día' },
      { valor: 'poca', emoji: '🌥️', titulo: 'Poquita', texto: 'Un rincón lejos de las ventanas' },
    ],
  },
  {
    clave: 'alto',
    titulo: '¿Qué tan grande es el espacio?',
    opciones: [
      { valor: '1.8', emoji: '🛋️', titulo: 'Un rincón', texto: 'Junto al sofá o en un balcón' },
      { valor: '2.3', emoji: '🏠', titulo: 'Una sala normal', texto: 'Techo de altura normal' },
      { valor: '9', emoji: '🏛️', titulo: 'Techo alto', texto: 'Doble altura, lobby o recibidor grande' },
    ],
  },
  {
    clave: 'estilo',
    titulo: '¿Qué estilo te enamora?',
    opciones: [
      { valor: 'fina', emoji: '🍃', titulo: 'Ligero y delicado', texto: 'Hojitas pequeñas, se ve fresco y elegante' },
      { valor: 'grande', emoji: '🌿', titulo: 'Protagonista', texto: 'Hojas grandes que roban miradas' },
      { valor: 'tropical', emoji: '🌴', titulo: 'Tropical', texto: 'Helechos, palmas y mucho verde' },
    ],
  },
  {
    clave: 'agua',
    titulo: 'Sé sincero… ¿qué tal eres regando? 😅',
    opciones: [
      { valor: 'mucho', emoji: '💧', titulo: 'Me encanta regar', texto: 'Lo haría todos los días' },
      { valor: 'normal', emoji: '🙂', titulo: 'Lo normal', texto: 'Una o dos veces por semana' },
      { valor: 'poco', emoji: '🙈', titulo: 'Se me olvida', texto: 'Necesito algo que me perdone' },
    ],
  },
];

const RESULTADO: Record<string, { titulo: string; texto: string }> = {
  fina: { titulo: 'Tu espacio pide algo ligero y delicado 🍃', texto: 'Árboles de hoja menuda que llenan de textura sin quitar espacio.' },
  grande: { titulo: 'Tu espacio pide una pieza protagonista 🌿', texto: 'Hojas grandes que se roban todas las miradas de la sala.' },
  tropical: { titulo: 'Tu espacio tiene alma tropical 🌴', texto: 'Mucho verde, frondoso y fresco, como estar de vacaciones.' },
};

export default function Quiz({ lista, whatsapp }: { lista: PiezaQuiz[]; whatsapp: string }) {
  const [paso, setPaso] = useState(0);
  const [resp, setResp] = useState<Record<string, string>>({});

  const elegir = (clave: string, valor: string) => {
    setResp((r) => ({ ...r, [clave]: valor }));
    setPaso((n) => n + 1);
  };
  const reiniciar = () => {
    setResp({});
    setPaso(0);
  };

  if (paso < PREGUNTAS.length) {
    const q = PREGUNTAS[paso];
    return (
      <div className="t-quiz-caja" key={paso}>
        <div className="t-quiz-progreso" aria-label={`Pregunta ${paso + 1} de ${PREGUNTAS.length}`}>
          {PREGUNTAS.map((_, i) => (
            <span key={i} className={i <= paso ? 'on' : ''} />
          ))}
        </div>
        <p className="t-quiz-num">
          Pregunta {paso + 1} de {PREGUNTAS.length}
        </p>
        <h2>{q.titulo}</h2>
        <div className="t-quiz-opciones">
          {q.opciones.map((o) => (
            <button type="button" key={o.valor} className="t-quiz-op" onClick={() => elegir(q.clave, o.valor)}>
              <span className="t-quiz-emoji" aria-hidden="true">
                {o.emoji}
              </span>
              <b>{o.titulo}</b>
              <small>{o.texto}</small>
            </button>
          ))}
        </div>
        {paso > 0 && (
          <button type="button" className="t-quiz-atras" onClick={() => setPaso((n) => n - 1)}>
            <ArrowLeft size={16} strokeWidth={2.5} aria-hidden="true" /> Atrás
          </button>
        )}
      </div>
    );
  }

  const top = recomendar(lista, resp);
  const res = !top.length
    ? { titulo: 'Tu espacio es especial 🌱', texto: 'Necesita un árbol escogido a mano para él.' }
    : top[0].estilo === resp.estilo
      ? RESULTADO[resp.estilo]
      : { titulo: 'Estos van perfecto con tu espacio 🌳', texto: 'Cumplen con la luz, el tamaño y el riego que nos contaste.' };
  const nombres = top.map((p) => `${p.nombre} ${p.altura.toFixed(2)} m`).join(', ');
  const luzTxt = { mucha: 'mucha luz', media: 'bastante luz', poca: 'poca luz' }[resp.luz] ?? '';
  const wa = `https://wa.me/${whatsapp}?text=${encodeURIComponent(
    top.length
      ? `Hola Home & Garden, hice el quiz (${luzTxt}) y me salieron: ${nombres}. ¿Me confirman cuál va mejor en mi espacio?`
      : `Hola Home & Garden, hice el quiz (${luzTxt}) y no me salió ningún árbol. ¿Me ayudan a buscar uno para mi espacio?`,
  )}`;

  return (
    <div className="t-quiz-caja t-quiz-res" key="res">
      <span className="t-chip t-chip-sol">Tu resultado ✨</span>
      <h2>{res.titulo}</h2>
      <p>{res.texto}</p>
      {top.length === 0 ? (
        <p className="t-quiz-aviso">
          Hoy no tenemos en la tienda un árbol que cumpla con todo lo que nos contaste. Escríbenos y te buscamos uno en el vivero que sí funcione en tu espacio.
        </p>
      ) : (
      <div className="t-quiz-top">
        {top.map((p, i) => (
          <article key={p.id} className="t-quiz-arbol">
            {i === 0 && <span className="t-quiz-match">¡Tu match!</span>}
            <div className="t-quiz-foto">{p.foto && <img src={p.foto} alt={p.nombre} loading="lazy" />}</div>
            <h3>{p.nombre}</h3>
            <p>
              {p.altura.toFixed(2)} m{p.precio != null ? ` · B/. ${p.precio}` : ''}
            </p>
            <Link className="t-btn t-btn-blanco" href={`/arboles-de-interior#${p.id}`}>
              Ver árbol
            </Link>
            {p.probar && (
              <Link className="t-quiz-probar" href={`/prueba-en-tu-espacio?arbol=${p.id}`}>
                <Sofa size={15} strokeWidth={2.5} aria-hidden="true" /> Pruébalo en tu espacio
              </Link>
            )}
          </article>
        ))}
      </div>
      )}
      <p className="t-quiz-nota">
        Es una recomendación según lo que nos contaste. Antes de comprar, escríbenos por WhatsApp y te confirmamos que el árbol va bien en tu espacio.
      </p>
      <div className="t-quiz-final">
        <a className="t-btn t-btn-verde" href={wa} target="_blank" rel="noopener noreferrer">
          Ayúdenme a elegir por WhatsApp
        </a>
        <button type="button" className="t-btn t-btn-blanco" onClick={reiniciar}>
          <RotateCcw size={16} strokeWidth={2.5} aria-hidden="true" /> Repetir el quiz
        </button>
      </div>
    </div>
  );
}
