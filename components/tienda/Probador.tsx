'use client';
import { useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import { Camera, Download, FlipHorizontal2, ImagePlus, Minus, Plus, ShoppingBag } from 'lucide-react';
import { formatoBalboas } from '@/lib/catalogo';

export type ArbolProbador = {
  id: string;
  nombre: string;
  altura: string;
  precio: number | null;
  recorte: string;
};

/** Posición del árbol dentro de la foto, en fracciones (0 a 1) para que sirva igual en pantalla y al guardar. */
type Pos = { x: number; base: number; alto: number; espejo: boolean };

const POS_INICIAL: Pos = { x: 0.5, base: 0.94, alto: 0.62, espejo: false };
const ALTO_MIN = 0.08;
const ALTO_MAX = 1.6;

const limitar = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

function cargarImagen(src: string): Promise<HTMLImageElement> {
  return new Promise((ok, mal) => {
    const img = new Image();
    img.onload = () => ok(img);
    img.onerror = mal;
    img.src = src;
  });
}

/**
 * "Pruébalo en tu espacio": el cliente sube o toma una foto de su espacio, elige un árbol
 * (recorte sin fondo), lo arrastra con el dedo y lo agranda o achica con dos dedos.
 * Todo pasa en el celular del cliente: la foto no se sube a ningún lado.
 */
export default function Probador({ arboles, inicial }: { arboles: ArbolProbador[]; inicial?: string }) {
  const [elegido, setElegido] = useState(() => arboles.find((a) => a.id === inicial) ?? arboles[0]);
  const [foto, setFoto] = useState<string | null>(null);
  const [proporcion, setProporcion] = useState(3 / 4);
  const [pos, setPos] = useState<Pos>(POS_INICIAL);
  const [proporcionArbol, setProporcionArbol] = useState(0.6);
  const [guardando, setGuardando] = useState(false);
  const escena = useRef<HTMLDivElement>(null);
  const dedos = useRef(new Map<number, { x: number; y: number }>());
  const gesto = useRef<{ pos: Pos; dedos: Map<number, { x: number; y: number }> } | null>(null);
  const entrada = useRef<HTMLInputElement>(null);
  const tira = useRef<HTMLDivElement>(null);
  const posActual = useRef(pos);
  useEffect(() => {
    posActual.current = pos;
  }, [pos]);

  // Al llegar desde la tarjeta de un árbol, se muestra ese árbol a la vista en la lista.
  useEffect(() => {
    tira.current?.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, []);

  useEffect(() => () => {
    if (foto) URL.revokeObjectURL(foto);
  }, [foto]);

  const elegirFoto = (archivo?: File) => {
    if (!archivo) return;
    const url = URL.createObjectURL(archivo);
    cargarImagen(url)
      .then((img) => {
        setProporcion(img.naturalWidth / img.naturalHeight);
        setFoto(url);
        setPos(POS_INICIAL);
        requestAnimationFrame(() => escena.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
      })
      .catch(() => alert('No pudimos abrir esa foto. Prueba con otra.'));
  };

  const cambiarArbol = (a: ArbolProbador) => {
    setElegido(a);
    // Al cambiar de árbol se mantiene la escala: un árbol más alto se ve más alto.
    setPos((p) => ({ ...p, alto: limitar((p.alto * Number(a.altura)) / Number(elegido.altura), ALTO_MIN, ALTO_MAX) }));
  };

  const escalar = (factor: number) => setPos((p) => ({ ...p, alto: limitar(p.alto * factor, ALTO_MIN, ALTO_MAX) }));

  // Un dedo mueve el árbol; dos dedos lo mueven y le cambian el tamaño.
  const empezar = (e: ReactPointerEvent<HTMLDivElement>) => {
    escena.current?.setPointerCapture(e.pointerId);
    dedos.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    gesto.current = { pos: posActual.current, dedos: new Map(dedos.current) };
  };

  const mover = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!dedos.current.has(e.pointerId) || !gesto.current || !escena.current) return;
    dedos.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const caja = escena.current.getBoundingClientRect();
    const inicio = [...gesto.current.dedos.values()];
    const ahora = [...gesto.current.dedos.keys()].map((id) => dedos.current.get(id) ?? gesto.current!.dedos.get(id)!);
    const centro = (ps: { x: number; y: number }[]) => ({
      x: ps.reduce((s, p) => s + p.x, 0) / ps.length,
      y: ps.reduce((s, p) => s + p.y, 0) / ps.length,
    });
    const c0 = centro(inicio);
    const c1 = centro(ahora);
    const p0 = gesto.current.pos;
    let alto = p0.alto;
    if (inicio.length >= 2) {
      const d0 = Math.hypot(inicio[0].x - inicio[1].x, inicio[0].y - inicio[1].y);
      const d1 = Math.hypot(ahora[0].x - ahora[1].x, ahora[0].y - ahora[1].y);
      if (d0 > 10) alto = limitar(p0.alto * (d1 / d0), ALTO_MIN, ALTO_MAX);
    }
    const nueva = {
      ...p0,
      alto,
      x: limitar(p0.x + (c1.x - c0.x) / caja.width, 0, 1),
      base: limitar(p0.base + (c1.y - c0.y) / caja.height, 0.05, 1.1),
    };
    posActual.current = nueva;
    setPos(nueva);
  };

  const soltar = (e: ReactPointerEvent<HTMLDivElement>) => {
    dedos.current.delete(e.pointerId);
    gesto.current = dedos.current.size ? { pos: posActual.current, dedos: new Map(dedos.current) } : null;
  };

  // En computadora, la rueda del mouse también cambia el tamaño.
  useEffect(() => {
    const el = escena.current;
    if (!el) return;
    const rueda = (e: WheelEvent) => {
      e.preventDefault();
      setPos((p) => ({ ...p, alto: limitar(p.alto * Math.exp(-e.deltaY * 0.0015), ALTO_MIN, ALTO_MAX) }));
    };
    el.addEventListener('wheel', rueda, { passive: false });
    return () => el.removeEventListener('wheel', rueda);
  }, [foto]);

  const guardar = async () => {
    if (!foto) return;
    setGuardando(true);
    try {
      const [fondo, arbol] = await Promise.all([cargarImagen(foto), cargarImagen(elegido.recorte)]);
      const escala = Math.min(1, 2000 / Math.max(fondo.naturalWidth, fondo.naturalHeight));
      const W = Math.round(fondo.naturalWidth * escala);
      const H = Math.round(fondo.naturalHeight * escala);
      const lienzo = document.createElement('canvas');
      lienzo.width = W;
      lienzo.height = H;
      const ctx = lienzo.getContext('2d')!;
      ctx.drawImage(fondo, 0, 0, W, H);

      const h = pos.alto * H;
      const w = h * (arbol.naturalWidth / arbol.naturalHeight);
      const cx = pos.x * W;
      const by = pos.base * H;

      // Sombra suave en el piso, debajo del pote.
      ctx.save();
      ctx.translate(cx, by);
      ctx.scale(1, 0.22);
      const sombra = ctx.createRadialGradient(0, 0, 0, 0, 0, w * 0.32);
      sombra.addColorStop(0, 'rgba(0,0,0,0.38)');
      sombra.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = sombra;
      ctx.beginPath();
      ctx.arc(0, 0, w * 0.32, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(cx, by - h);
      if (pos.espejo) ctx.scale(-1, 1);
      ctx.drawImage(arbol, -w / 2, 0, w, h);
      ctx.restore();

      const t = Math.max(14, Math.round(W * 0.022));
      ctx.font = `800 ${t}px Arial, sans-serif`;
      ctx.textAlign = 'right';
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.shadowColor = 'rgba(0,0,0,0.5)';
      ctx.shadowBlur = t / 3;
      ctx.fillText(`${elegido.nombre} ${elegido.altura} m · homeandgardenpa.com`, W - t, H - t);

      const blob = await new Promise<Blob | null>((ok) => lienzo.toBlob(ok, 'image/jpeg', 0.9));
      if (!blob) throw new Error('sin imagen');
      const nombre = `mi-espacio-${elegido.id}.jpg`;
      const archivo = new File([blob], nombre, { type: 'image/jpeg' });
      if (navigator.canShare?.({ files: [archivo] })) {
        try {
          await navigator.share({ files: [archivo], title: `${elegido.nombre} en mi espacio` });
          return;
        } catch (err) {
          if ((err as Error).name === 'AbortError') return;
        }
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = nombre;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    } catch {
      alert('No pudimos guardar la foto. Intenta de nuevo.');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="pr">
      <div className="pr-escenario">
        {foto ? (
          <div
            ref={escena}
            className="pr-escena"
            style={{ aspectRatio: proporcion, width: `min(100%, calc((100vh - 130px) * ${proporcion}))` }}
            onPointerDown={empezar}
            onPointerMove={mover}
            onPointerUp={soltar}
            onPointerCancel={soltar}
          >
            <img className="pr-fondo" src={foto} alt="Foto de tu espacio" draggable={false} />
            <div
              className="pr-arbol"
              style={{
                left: `${pos.x * 100}%`,
                top: `${pos.base * 100}%`,
                height: `${pos.alto * 100}%`,
                aspectRatio: proporcionArbol,
              }}
            >
              <span className="pr-sombra" aria-hidden="true" />
              <img
                src={elegido.recorte}
                alt={`${elegido.nombre} de ${elegido.altura} m`}
                draggable={false}
                onLoad={(e) => setProporcionArbol(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
                style={pos.espejo ? { transform: 'scaleX(-1)' } : undefined}
              />
            </div>
          </div>
        ) : (
          <button type="button" className="pr-vacio" onClick={() => entrada.current?.click()}>
            <span className="pr-vacio-icono">
              <Camera size={34} strokeWidth={2.2} aria-hidden="true" />
            </span>
            <b>Toma o sube una foto de tu espacio</b>
            <span>Párate de frente al rincón donde quieres el árbol, con el piso a la vista.</span>
            <span className="t-btn t-btn-sol">
              <ImagePlus size={18} strokeWidth={2.5} aria-hidden="true" /> Elegir foto
            </span>
          </button>
        )}
        <input
          ref={entrada}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => {
            elegirFoto(e.target.files?.[0]);
            e.target.value = '';
          }}
        />
      </div>

      <div className="pr-panel">
        {foto && (
          <>
            <p className="pr-ayuda">
              Arrastra el árbol con un dedo y usa dos dedos para agrandarlo o achicarlo. Pon la base del pote sobre el piso.
            </p>
            <div className="pr-controles">
              <button type="button" className="pr-ctrl" onClick={() => escalar(1 / 1.08)} aria-label="Achicar árbol">
                <Minus size={18} strokeWidth={2.8} />
              </button>
              <button type="button" className="pr-ctrl" onClick={() => escalar(1.08)} aria-label="Agrandar árbol">
                <Plus size={18} strokeWidth={2.8} />
              </button>
              <button type="button" className="pr-ctrl" onClick={() => setPos((p) => ({ ...p, espejo: !p.espejo }))} aria-label="Voltear árbol">
                <FlipHorizontal2 size={18} strokeWidth={2.5} />
              </button>
              <button type="button" className="pr-ctrl pr-ctrl-texto" onClick={() => entrada.current?.click()}>
                <Camera size={17} strokeWidth={2.5} aria-hidden="true" /> Otra foto
              </button>
              <button type="button" className="t-btn t-btn-sol pr-guardar" onClick={guardar} disabled={guardando}>
                <Download size={17} strokeWidth={2.5} aria-hidden="true" /> {guardando ? 'Guardando…' : 'Guardar foto'}
              </button>
            </div>

          </>
        )}

        <h3 className="pr-titulo-lista">Elige un árbol</h3>
        <div className="pr-tira" ref={tira} role="group" aria-label="Árboles para probar">
          {arboles.map((a) => (
            <button
              key={a.id}
              type="button"
              className="pr-opcion"
              aria-pressed={a.id === elegido.id}
              onClick={() => cambiarArbol(a)}
            >
              <span className="pr-opcion-foto">
                <img src={a.recorte} alt="" loading="lazy" />
              </span>
              <span className="pr-opcion-nombre">{a.nombre}</span>
              <span className="pr-opcion-alto">{a.altura} m</span>
            </button>
          ))}
        </div>
        <div className="pr-elegido">
          <div>
            <h2>{elegido.nombre}</h2>
            <p>
              <b>{elegido.altura} m</b> de alto · {elegido.precio != null ? formatoBalboas(elegido.precio) : 'Consultar precio'}
            </p>
          </div>
          <a className="t-btn t-btn-verde pr-quiero" href={`/arboles-de-interior#${elegido.id}`}>
            <ShoppingBag size={17} strokeWidth={2.5} aria-hidden="true" /> Lo quiero
          </a>
        </div>

        {foto && (
              <p className="pr-pista">
              Para calcular el tamaño: una puerta normal mide unos 2.10 m y un techo de casa, unos 2.50 m. Este árbol mide {elegido.altura} m
              de piso a punta, con su pote.
            </p>
        )}
        <p className="pr-privado">Tu foto no se sube a internet: todo pasa en tu celular.</p>
      </div>
    </div>
  );
}
