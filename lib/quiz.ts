import { type Arbol, todasLasPiezas } from './catalogo';

export type PiezaQuiz = {
  id: string;
  nombre: string;
  altura: number;
  foto?: string;
  precio: number | null;
  estilo: 'fina' | 'grande' | 'tropical';
  aguaFrecuente: boolean;
  /** La luz mínima que necesita: 'mucha' = sol directo un rato, 'media' = muy luminoso sin sol directo, 'poca' = aguanta poca luz. */
  luzMinima: 'poca' | 'media' | 'mucha';
  probar: boolean;
};

// Estilo de cada pieza para el quiz, a partir del catálogo.
function estilo(a: Arbol): PiezaQuiz['estilo'] {
  if (/helecho|palma|dracaena|lorito/.test(a.id)) return 'tropical';
  if (/grande|aterciopelada|triangular|alargada|compacto|densa|ficus de copa|gran formato/i.test(a.etiqueta)) return 'grande';
  return 'fina';
}

// Luz mínima de cada pieza para el quiz. Sin `luz` en el catálogo, la tarjeta
// dice "Muy luminosa, luz natural abundante": eso es 'media' (cerca de una
// ventana, claro todo el día). Las de SOL_DIRECTO necesitan 'mucha'.
const SOL_DIRECTO: string[] = [];
function luzMinima(a: Arbol): PiezaQuiz['luzMinima'] {
  if (SOL_DIRECTO.includes(a.id)) return 'mucha';
  if (/poca/i.test(a.luz ?? '')) return 'poca';
  return 'media';
}

/** Las piezas disponibles (no vendidas) con los datos que usa el quiz. */
export function piezasQuiz(): PiezaQuiz[] {
  return todasLasPiezas
    .filter((a) => !a.vendido)
    .map((a) => ({
      id: a.id,
      nombre: a.nombre,
      altura: Number(a.altura),
      foto: a.foto,
      precio: a.precio,
      estilo: estilo(a),
      aguaFrecuente: /constante|frecuente/i.test(a.riego),
      luzMinima: luzMinima(a),
      probar: Boolean(a.recorte),
    }));
}

// Reglas del quiz. Luz, tamaño y riego son OBLIGATORIAS: nunca se recomienda
// un árbol que necesite más luz de la que hay, que no quepa en el espacio o que
// pida riego constante a alguien que se olvida de regar. El estilo solo ordena.
const NIVEL_LUZ = { poca: 0, media: 1, mucha: 2 } as const;

export function recomendar(lista: PiezaQuiz[], r: Record<string, string>) {
  const max = Number(r.alto);
  const luzHay = NIVEL_LUZ[r.luz as keyof typeof NIVEL_LUZ] ?? 0;
  const candidatos = lista.filter(
    (p) =>
      p.altura <= max + 0.001 &&
      NIVEL_LUZ[p.luzMinima] <= luzHay &&
      !(r.agua === 'poco' && p.aguaFrecuente),
  );
  const puntos = (p: PiezaQuiz) => {
    let s = 0;
    if (p.estilo === r.estilo) s += 10;
    if (r.agua === 'mucho' && p.aguaFrecuente) s += 1;
    // En espacios grandes preferimos los más altos; en los chicos, los que llenan sin pasarse.
    s += p.altura / 3;
    return s;
  };
  return candidatos
    .map((p) => ({ p, s: puntos(p) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, 3)
    .map((x) => x.p);
}

