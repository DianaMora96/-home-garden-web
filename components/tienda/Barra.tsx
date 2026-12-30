import Link from 'next/link';
import { Gift, Menu, MessageCircle } from 'lucide-react';
import { WHATSAPP } from '@/lib/catalogo';

export const TIENDA_CUANTO = 'https://cuanto.app/homeandgarden';

type Enlace = { href: string; texto: string; externo?: boolean; clase?: string; icono?: boolean };

export const enlaces: Enlace[] = [
  { href: '/arboles-de-interior', texto: 'Árboles de interior' },
  { href: '/#plantas-de-interior', texto: 'Plantas grandes' },
  { href: '/#mas-plantas', texto: 'Plantas pequeñas' },
  { href: '/portafolio', texto: 'Portafolio' },
  { href: '/#como-comprar', texto: 'Cómo comprar' },
  { href: '/cuidados', texto: 'Cuidados de árboles' },
];

/** Barra de arriba de la tienda: enlaces a cada sección y, en el celular, un menú desplegable. */
export default function Barra() {
  const externo = { target: '_blank', rel: 'noopener noreferrer' };
  return (
    <header className="t-barra">
      <div className="t-wrap t-barra-in">
        <Link href="/" aria-label="Home & Garden, inicio">
          <img src="/brand/HG-logo-horizontal-color.svg" alt="Home & Garden" className="t-barra-logo" />
        </Link>
        <nav className="t-barra-nav" aria-label="Secciones">
          {enlaces.map((e) => (
            e.externo ? (
              <a key={e.href} className={`t-barra-link ${e.clase ?? ''}`} href={e.href} {...externo}>
                {e.texto}
              </a>
            ) : (
              <Link key={e.href} className={`t-barra-link ${e.clase ?? ''}`} href={e.href}>
                {e.icono && <Gift size={15} strokeWidth={2.5} aria-hidden="true" />} {e.texto}
              </Link>
            )
          ))}
          <details className="t-menu">
            <summary>
              <Menu size={16} strokeWidth={2.6} aria-hidden="true" /> Menú
            </summary>
            <div className="t-menu-lista">
              {enlaces.map((e) => (
                e.externo ? (
                  <a key={e.href} href={e.href} {...externo}>
                    {e.texto}
                  </a>
                ) : (
                  <Link key={e.href} href={e.href}>
                    {e.texto}
                  </Link>
                )
              ))}
            </div>
          </details>
          <a className="t-barra-wa" href={`https://wa.me/${WHATSAPP}`} {...externo}>
            <MessageCircle size={16} strokeWidth={2.5} aria-hidden="true" />
            WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
