'use client';

import { useState } from 'react';
import type { Arbol } from '@/lib/catalogo';
import { TarjetaArbol } from '@/components/tienda/TarjetaArbol';

type Orden = 'recomendados' | 'precio-asc' | 'precio-desc' | 'altura-asc' | 'altura-desc';

const ALTURAS = [
  // min es exclusivo y max inclusivo, para que ninguna altura quede fuera.
  { id: 'todas', texto: 'Todas', min: 0, max: Infinity },
  { id: 'pequenos', texto: 'Hasta 1.70 m', min: 0, max: 1.7 },
  { id: 'medianos', texto: '1.80 a 2.20 m', min: 1.7, max: 2.2 },
  { id: 'grandes', texto: 'Más de 2.20 m', min: 2.2, max: Infinity },
] as const;

const ORDENES: { id: Orden; texto: string }[] = [
  { id: 'recomendados', texto: 'Recomendados' },
  { id: 'precio-asc', texto: 'Precio: menor a mayor' },
  { id: 'precio-desc', texto: 'Precio: mayor a menor' },
  { id: 'altura-asc', texto: 'Altura: menor a mayor' },
  { id: 'altura-desc', texto: 'Altura: mayor a menor' },
];

export default function CatalogoFiltrable({ arboles, cdn, activo }: { arboles: Arbol[]; cdn: string; activo: boolean }) {
  const [altura, setAltura] = useState<(typeof ALTURAS)[number]['id']>('todas');
  const [orden, setOrden] = useState<Orden>('recomendados');

  const rango = ALTURAS.find((r) => r.id === altura)!;
  let lista = arboles.filter((a) => {
    const h = parseFloat(a.altura);
    return h > rango.min && h <= rango.max;
  });

  if (orden !== 'recomendados') {
    const [campo, dir] = orden.split('-') as ['precio' | 'altura', 'asc' | 'desc'];
    const valor = (a: Arbol) => (campo === 'precio' ? a.precio : parseFloat(a.altura));
    lista = [...lista].sort((a, b) => {
      // Los vendidos y los que no tienen precio van al final.
      if (!!a.vendido !== !!b.vendido) return a.vendido ? 1 : -1;
      const va = valor(a);
      const vb = valor(b);
      if (va == null || vb == null) return va == null ? (vb == null ? 0 : 1) : -1;
      return dir === 'asc' ? va - vb : vb - va;
    });
  }

  return (
    <>
      <div className="t-filtros">
        <div className="t-filtro-grupo" role="group" aria-label="Filtrar por altura">
          <span>Altura:</span>
          {ALTURAS.map((r) => (
            <button key={r.id} type="button" className="t-filtro" aria-pressed={altura === r.id} onClick={() => setAltura(r.id)}>
              {r.texto}
            </button>
          ))}
        </div>
        <label className="t-filtro-grupo">
          <span>Ordenar:</span>
          <select className="t-filtro-select" value={orden} onChange={(e) => setOrden(e.target.value as Orden)}>
            {ORDENES.map((o) => (
              <option key={o.id} value={o.id}>
                {o.texto}
              </option>
            ))}
          </select>
        </label>
      </div>
      {lista.length > 0 ? (
        <div className="t-grid">
          {lista.map((a) => (
            <TarjetaArbol key={a.id} a={a} cdn={cdn} activo={activo} />
          ))}
        </div>
      ) : (
        <p className="t-filtros-vacio">No hay árboles de esa altura hoy. Escríbenos y te avisamos cuando llegue uno.</p>
      )}
    </>
  );
}
