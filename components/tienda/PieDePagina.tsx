import Link from 'next/link';
import { Clock, MapPin, MessageCircle, Navigation } from 'lucide-react';
import { enlaces } from '@/components/tienda/Barra';
import { UBICACION, WHATSAPP } from '@/lib/catalogo';

const externo = { target: '_blank', rel: 'noopener noreferrer' };
const telefono = `${WHATSAPP.slice(3, 7)}-${WHATSAPP.slice(7)}`;

/** Pie de página de todas las páginas: secciones, ubicación con Google Maps y Waze, y contacto. */
export default function PieDePagina({ className = '', equipo = false }: { className?: string; equipo?: boolean }) {
  return (
    <footer className={`t-pie ${className}`}>
      <div className="t-wrap t-pie-cols">
        <div className="t-pie-marca">
          <img src="/brand/HG-logo-horizontal-blanco.svg" alt="Home & Garden, vivero y paisajismo" />
          <p>Vivero de árboles, palmas y plantas de interior en Panamá. Cada pieza es única.</p>
        </div>
        <nav aria-label="Secciones del pie">
          <h3>Explorar</h3>
          <ul>
            {enlaces.map((e) => (
              <li key={e.href}>
                <Link href={e.href}>{e.texto}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h3>Visítanos</h3>
          <p className="t-pie-dato">
            <MapPin size={18} strokeWidth={2.4} aria-hidden="true" />
            <span>{UBICACION.direccion || UBICACION.nombre}</span>
          </p>
          {UBICACION.horario && (
            <p className="t-pie-dato">
              <Clock size={18} strokeWidth={2.4} aria-hidden="true" />
              <span>{UBICACION.horario}</span>
            </p>
          )}
          <div className="t-pie-mapas">
            <a className="t-pie-mapa" href={UBICACION.googleMaps} {...externo}>
              <MapPin size={16} strokeWidth={2.5} aria-hidden="true" /> Google Maps
            </a>
            <a className="t-pie-mapa" href={UBICACION.waze} {...externo}>
              <Navigation size={16} strokeWidth={2.5} aria-hidden="true" /> Waze
            </a>
          </div>
        </div>
        <div>
          <h3>Contacto</h3>
          <a className="t-pie-dato" href={`https://wa.me/${WHATSAPP}`} {...externo}>
            <MessageCircle size={18} strokeWidth={2.4} aria-hidden="true" />
            <span>+507 {telefono}</span>
          </a>
          <a className="t-pie-dato" href="https://instagram.com/homeandgardenpa" {...externo}>
            <span aria-hidden="true">📷</span>
            <span>@homeandgardenpa</span>
          </a>
        </div>
      </div>
      <div className="t-wrap t-pie-in">
        <p>
          © {new Date().getFullYear()} Home & Garden Panamá · Pagos seguros con Yappy, ACH y tarjeta
          {equipo && (
            <>
              {' · '}
              <a className="t-pie-equipo" href="https://homeandgarden-crm.vercel.app">
                Acceso equipo
              </a>
            </>
          )}
        </p>
      </div>
    </footer>
  );
}
