'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, RotateCcw, Sofa } from 'lucide-react';

export type PiezaQuiz = {
  id: string;
  nombre: string;
  altura: number;
  foto?: string;
  precio: number | null;
  estilo: 'fina' | 'grande' | 'tropical';
  aguaFrecuente: boolean;
  pocaLuz: boolean;
  probar: boolean;
};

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

function recomendar(lista: PiezaQuiz[], r: Record<string, string>) {
  const max = Number(r.alto);
  let candidatos = lista.filter((p) => p.altura <= max + 0.05);
  if (candidatos.length < 3) candidatos = [...lista].sort((a, b) => a.altura - b.altura).slice(0, 6);
  const puntos = (p: PiezaQuiz) => {
    let s = 0;
    if (p.estilo === r.estilo) s += 3;
    if (r.agua === 'mucho' && p.aguaFrecuente) s += 1;
    if (r.agua === 'poco' && !p.aguaFrecuente) s += 1;
    if (r.luz === 'poca') s += p.pocaLuz ? 4 : -2;
    // En espacios grandes preferimos los más altos; en los chicos, los que llenan sin pasarse.
    s += max > 3 ? p.altura / 2 : p.altura / 10;
    return s;
  };
  return candidatos
    .map((p) => ({ p, s: puntos(p) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, 3)
    .map((x) => x.p);
}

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
  const res = RESULTADO[resp.estilo] ?? RESULTADO.fina;
  const nombres = top.map((p) => `${p.nombre} ${p.altura.toFixed(2)} m`).join(', ');
  const wa = `https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hola Home & Garden, hice el quiz y me salieron: ${nombres}. ¿Me ayudan a elegir?`)}`;

  return (
    <div className="t-quiz-caja t-quiz-res" key="res">
      <span className="t-chip t-chip-sol">Tu resultado ✨</span>
      <h2>{res.titulo}</h2>
      <p>{res.texto}</p>
      {resp.luz === 'poca' && !top.some((p) => p.pocaLuz) && (
        <p className="t-quiz-aviso">Ojo: casi todos nuestros árboles necesitan buena luz natural. Escríbenos y te decimos cuál aguanta mejor tu rincón.</p>
      )}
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
