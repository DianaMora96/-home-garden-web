import type { Arbol } from '@/lib/catalogo';
import { formatoBalboas } from '@/lib/catalogo';
import CompraYappy from '@/components/tienda/CompraYappy';
import FotoArbol from '@/components/tienda/FotoArbol';


export function TarjetaArbol({ a, cdn, activo }: { a: Arbol; cdn: string; activo: boolean }) {
  return (
    <article id={a.id} className="t-card">
      <div className="t-marco">
        {a.foto ? (
          <FotoArbol foto={a.foto} video={a.video} alt={`${a.nombre} de ${a.altura} m, árbol del vivero Home & Garden en Panamá`} />
        ) : (
          <div className="t-ph">
            <img src="/brand/HG-icono-color.svg" alt="" />
            <span>Foto pronto</span>
          </div>
        )}
        {a.nuevo && <span className="t-nuevo">New</span>}
        <span className="t-altura">
          <b>{a.altura} m</b> de alto
        </span>
      </div>
      <div className="t-card-info">
        <span className="t-etiqueta">{a.etiqueta}</span>
        <h3>{a.nombre}</h3>
        {a.latin && <p className="t-latin">{a.latin}</p>}
        <p className="t-desc">{a.descripcion}</p>
        {a.nota && <p className="t-nota">{a.nota}</p>}
        <details className="t-detalles">
          <summary>Luz y riego</summary>
          <dl className="t-specs">
            <div>
              <dt>Luz</dt>
              <dd>Muy luminosa, luz natural abundante</dd>
            </div>
            <div>
              <dt>Riego</dt>
              <dd>{a.riego}</dd>
            </div>
          </dl>
        </details>
        <CompraYappy arbol={a} cdn={cdn} activo={activo} />
      </div>
    </article>
  );
}

export function TarjetaVendido({ a }: { a: Arbol }) {
  return (
    <article className="t-vendido">
      <div className="t-marco">
        {a.foto ? (
          <img className="t-foto" src={a.foto} alt={a.nombre} loading="lazy" />
        ) : (
          <div className="t-ph">
            <img src="/brand/HG-icono-color.svg" alt="" />
          </div>
        )}
        <span className="t-liston">¡Se fue a casa! 🌿</span>
      </div>
      <h3>{a.nombre}</h3>
      <p>
        {a.altura} m · {a.etiqueta}
      </p>
      {a.precio != null && <p className="t-vendido-precio">Vendido en {formatoBalboas(a.precio)}</p>}
    </article>
  );
}
