import type { MetadataRoute } from 'next';
import { SITIO } from '@/lib/catalogo';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITIO, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${SITIO}/arboles-de-interior`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITIO}/que-arbol-va-conmigo`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITIO}/prueba-en-tu-espacio`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITIO}/portafolio`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITIO}/empresa`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
  ];
}
