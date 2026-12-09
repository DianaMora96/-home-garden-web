'use client';
import { useRef, useState } from 'react';
import { Camera, Play } from 'lucide-react';

type Props = { foto: string; video?: string; alt: string };

/** Foto del árbol con su video (siempre sin sonido) como segunda vista: se toca o se desliza para cambiar. */
export default function FotoArbol({ foto, video, alt }: Props) {
  const [vista, setVista] = useState<'foto' | 'video'>('foto');
  const inicioX = useRef<number | null>(null);

  if (!video) return <img className="t-foto" src={foto} alt={alt} loading="lazy" />;

  const cambiar = (v: 'foto' | 'video') => setVista(v);

  return (
    <div
      className="t-medios"
      onTouchStart={(e) => (inicioX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (inicioX.current == null) return;
        const dx = e.changedTouches[0].clientX - inicioX.current;
        inicioX.current = null;
        if (dx < -40) cambiar('video');
        if (dx > 40) cambiar('foto');
      }}
    >
      {vista === 'foto' ? (
        <img className="t-foto" src={foto} alt={alt} loading="lazy" />
      ) : (
        <video className="t-foto" src={video} poster={foto} autoPlay muted loop playsInline preload="none" aria-label={`Video de ${alt}`} />
      )}
      <div className="t-vistas" role="tablist" aria-label="Ver foto o video">
        <button type="button" role="tab" aria-selected={vista === 'foto'} className={vista === 'foto' ? 'activo' : ''} onClick={() => cambiar('foto')}>
          <Camera size={14} strokeWidth={2.5} /> Foto
        </button>
        <button type="button" role="tab" aria-selected={vista === 'video'} className={vista === 'video' ? 'activo' : ''} onClick={() => cambiar('video')}>
          <Play size={14} strokeWidth={2.5} /> Video
        </button>
      </div>
    </div>
  );
}
