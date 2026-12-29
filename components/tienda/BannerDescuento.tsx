'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { DESCUENTO_BIENVENIDA, WHATSAPP } from '@/lib/catalogo';

const CLAVE = 'hg-banner-descuento';
const DIAS_OCULTO = 14; // si lo cierra, no vuelve a salir en 2 semanas
const ESPERA_MS = 8000; // aparece a los 8 segundos o al bajar un poco

type Estado = 'oculto' | 'abierto' | 'enviando' | 'listo';

function yaLoVio() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE) || 'null') as { suscrito?: boolean; cerrado?: number } | null;
    if (!guardado) return false;
    if (guardado.suscrito) return true;
    return Boolean(guardado.cerrado && Date.now() - guardado.cerrado < DIAS_OCULTO * 864e5);
  } catch {
    return false;
  }
}

function recordar(valor: { suscrito?: boolean; cerrado?: number }) {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(valor));
  } catch {}
}

export default function BannerDescuento() {
  const pathname = usePathname();
  const [estado, setEstado] = useState<Estado>('oculto');
  const [correo, setCorreo] = useState('');
  const [error, setError] = useState('');
  const [copiado, setCopiado] = useState(false);
  const [respuesta, setRespuesta] = useState<{ enviado?: boolean; yaEstaba?: boolean; codigo?: string }>({});
  const input = useRef<HTMLInputElement>(null);
  const { porcentaje } = DESCUENTO_BIENVENIDA;

  useEffect(() => {
    if (yaLoVio()) return;
    let listo = false;
    const abrir = () => {
      if (listo) return;
      listo = true;
      setEstado('abierto');
      window.removeEventListener('scroll', alBajar);
    };
    const alBajar = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max > 0.35) abrir();
    };
    const t = window.setTimeout(abrir, ESPERA_MS);
    window.addEventListener('scroll', alBajar, { passive: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('scroll', alBajar);
    };
  }, []);

  useEffect(() => {
    if (estado !== 'abierto') return;
    const alTeclear = (e: KeyboardEvent) => e.key === 'Escape' && cerrar();
    window.addEventListener('keydown', alTeclear);
    return () => window.removeEventListener('keydown', alTeclear);
  });

  function cerrar() {
    if (estado !== 'listo') recordar({ cerrado: Date.now() });
    setEstado('oculto');
  }

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setEstado('enviando');
    const empresa = (new FormData(e.currentTarget).get('empresa') as string) || '';
    try {
      const res = await fetch('/api/suscribir', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ correo, pagina: pathname, empresa }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; enviado?: boolean; yaEstaba?: boolean; codigo?: string };
      if (!res.ok) throw new Error(data.error || 'No pudimos guardar tu correo. Intenta de nuevo.');
      setRespuesta(data);
      recordar({ suscrito: true });
      setEstado('listo');
    } catch (err) {
      setError((err as Error).message);
      setEstado('abierto');
      input.current?.focus();
    }
  }

  async function copiar() {
    try {
      await navigator.clipboard.writeText(respuesta.codigo || '');
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 2000);
    } catch {}
  }

  if (estado === 'oculto') return null;

  const textoWa = respuesta.codigo
    ? `Hola Home & Garden, quiero usar mi código ${respuesta.codigo} del ${porcentaje}% en mi primera compra.`
    : `Hola Home & Garden, quiero usar mi código del ${porcentaje}% en mi primera compra.`;

  return (
    <aside className="t-oferta" role="dialog" aria-labelledby="t-oferta-titulo" aria-live="polite">
      <button type="button" className="t-oferta-cerrar" onClick={cerrar} aria-label="Cerrar">
        ×
      </button>
      <div className="t-oferta-sello" aria-hidden="true">
        <b>{porcentaje}%</b>
        <span>OFF</span>
      </div>

      {estado !== 'listo' ? (
        <>
          <h2 id="t-oferta-titulo">Llévate {porcentaje}% en tu primera compra</h2>
          <p>Déjanos tu correo y te enviamos tu código de descuento. También te avisamos cuando lleguen árboles, plantas y potes nuevos.</p>
          <form className="t-oferta-form" onSubmit={enviar} noValidate>
            <label className="t-oculto" htmlFor="t-oferta-correo">
              Tu correo
            </label>
            <input
              ref={input}
              id="t-oferta-correo"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="tucorreo@ejemplo.com"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
            />
            <input className="t-oculto" type="text" name="empresa" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button className="t-btn t-btn-sol" type="submit" disabled={estado === 'enviando'}>
              {estado === 'enviando' ? 'Guardando…' : `Quiero mi ${porcentaje}%`}
            </button>
          </form>
          {error && <p className="t-oferta-error">{error}</p>}
          <button type="button" className="t-oferta-no" onClick={cerrar}>
            No, gracias
          </button>
        </>
      ) : respuesta.enviado ? (
        <>
          <h2 id="t-oferta-titulo">¡Listo! Revisa tu correo 💌</h2>
          <p>
            {respuesta.yaEstaba
              ? `Este correo ya estaba registrado: busca nuestro mensaje "Tu código de ${porcentaje}% de descuento" en tu bandeja.`
              : `Te enviamos tu código de ${porcentaje}% a ${correo}. Si no lo ves en unos minutos, revisa en Promociones o Spam.`}
          </p>
          <p>Escríbenos por WhatsApp con tu código antes de pagar y te aplicamos el descuento en tu primera compra.</p>
          <a
            className="t-btn t-btn-verde"
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(textoWa)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Escribir por WhatsApp
          </a>
        </>
      ) : (
        <>
          <h2 id="t-oferta-titulo">¡Listo! Este es tu código 🌿</h2>
          <button type="button" className="t-oferta-codigo" onClick={copiar} aria-label={`Copiar código ${respuesta.codigo}`}>
            {respuesta.codigo}
            <small>{copiado ? '¡Copiado!' : 'Toca para copiar'}</small>
          </button>
          <p>Escríbenos por WhatsApp con tu código antes de pagar y te aplicamos el {porcentaje}% en tu primera compra.</p>
          <a
            className="t-btn t-btn-verde"
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(textoWa)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Usar mi código por WhatsApp
          </a>
        </>
      )}
    </aside>
  );
}
