import type { Arbol } from '@/lib/catalogo';
import { formatoBalboas, WHATSAPP } from '@/lib/catalogo';
import CompraYappy from '@/components/tienda/CompraYappy';
import FotoArbol from '@/components/tienda/FotoArbol';
import { Sofa } from 'lucide-react';

const wa = (texto: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;

function textoParecidos(a: Arbol) {
  return a.vendido
    ? `Hola Home & Garden, vi el ${a.nombre} de ${a.altura} m que se vendió. ¿Me mandan fotos de los parecidos que tienen?`
    : `Hola Home & Garden, me gusta el ${a.nombre} de ${a.altura} m. ¿Me mandan fotos de los otros parecidos que tienen?`;
}

export function TarjetaArbol({ a, cdn, activo }: { a: Arbol; cdn: string; activo: boolean }) {
  return (
    <article id={a.id} className={a.vendido ? 't-card t-card-vendida' : 't-card'}>
      <div className="t-marco">
        {a.foto ? (
          <FotoArbol foto={a.foto} video={a.video} alt={`${a.nombre} de ${a.altura} m, árbol del vivero Home & Garden en Panamá`} />
        ) : (
          <div className="t-ph">
            <img src="/brand/HG-icono-color.svg" alt="" />
            <span>Foto pronto</span>
          </div>
        )}
        {a.vendido ? <span className="t-liston">¡Se fue a casa! 🌿</span> : a.nuevo && <span className="t-nuevo">New</span>}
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
        {!!a.parecidos && !a.vendido && (
          <a className="t-parecidos" href={wa(textoParecidos(a))} target="_blank" rel="noopener noreferrer">
            <b>🌳 Hay {a.parecidos} más muy {a.parecidos === 1 ? 'parecido' : 'parecidos'} en el vivero</b>
            <span>Pide fotos por WhatsApp</span>
          </a>
        )}
        {a.recorte && !a.vendido && (
          <a className="t-probar" href={`/prueba-en-tu-espacio?arbol=${a.id}`}>
            <Sofa size={16} strokeWidth={2.5} aria-hidden="true" /> Pruébalo en tu espacio
          </a>
        )}
        <details className="t-detalles">
          <summary>Luz y riego</summary>
          <dl className="t-specs">
            <div>
              <dt>Luz</dt>
              <dd>{a.luz ?? 'Muy luminosa, luz natural abundante'}</dd>
            </div>
            <div>
              <dt>Riego</dt>
              <dd>{a.riego}</dd>
            </div>
          </dl>
        </details>
        {a.vendido ? (
          <div className="t-vendida-aviso">
            <p>{a.precio != null ? `Vendido en ${formatoBalboas(a.precio)}` : 'Vendido'}</p>
            {!!a.parecidos && (
              <p className="t-parecidos-vendido">
                🌳 ¡Tenemos {a.parecidos} más muy {a.parecidos === 1 ? 'parecido' : 'parecidos'}!
              </p>
            )}
            <a
              className={a.parecidos ? 't-btn t-btn-verde' : 't-btn t-btn-blanco'}
              href={wa(
                a.parecidos
                  ? textoParecidos(a)
                  : `Hola Home & Garden, me gustaría un árbol parecido al ${a.nombre} de ${a.altura} m que se vendió.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              {a.parecidos ? 'Ver los parecidos' : 'Quiero uno parecido'}
            </a>
          </div>
        ) : (
          <CompraYappy arbol={a} cdn={cdn} activo={activo} />
        )}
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
      {!!a.parecidos && (
        <a className="t-vendido-parecidos" href={wa(textoParecidos(a))} target="_blank" rel="noopener noreferrer">
          🌳 Hay {a.parecidos} más {a.parecidos === 1 ? 'parecido' : 'parecidos'}
        </a>
      )}
    </article>
  );
}
