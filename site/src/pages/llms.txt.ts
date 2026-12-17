import type { APIRoute } from 'astro';
import { getBlogPosts } from '../lib/sanity';
import { SITE_URL, ORG_NAME, ORG_DESCRIPTION } from '../lib/jsonld';

const SERVICES = [
  { title: 'Estrategia y branding', desc: 'Definimos tu propuesta de valor y construimos una identidad de marca con personalidad.' },
  { title: 'Diseño web y e-commerce', desc: 'Sitios web y tiendas online que presentan tu negocio y facilitan que te contacten.' },
  { title: 'Contenidos y redes sociales', desc: 'Contenidos que expresan tu marca y generan vínculos con tu audiencia.' },
  { title: 'Publicidad digital y performance', desc: 'Campañas en plataformas digitales orientadas a generar oportunidades medibles.' },
  { title: 'SEO y visibilidad digital', desc: 'Mejoramos la visibilidad de tu negocio en buscadores y experiencias de búsqueda con IA.' },
  { title: 'CRM, automatización y fidelización', desc: 'Conectamos herramientas, automatizamos comunicaciones y mejoramos la experiencia de tus clientes.' },
  { title: 'Consultoría de negocios y cultura', desc: 'Acompañamos decisiones de negocio, posicionamiento y liderazgo, y trabajamos la cultura interna.' },
  { title: 'Eventos de relacionamiento', desc: 'Diseñamos y producimos encuentros que fortalecen el vínculo con clientes, equipos y aliados.' },
];

export const GET: APIRoute = async () => {
  const posts = await getBlogPosts();

  const servicesBlock = SERVICES
    .map((s) => `- ${s.title}: ${s.desc} (${SITE_URL}/#servicios)`)
    .join('\n');

  const postsBlock = (posts ?? [])
    .map((p: any) => `- ${p.title}: ${p.excerpt ?? ''} (${SITE_URL}/blog/${p.slug?.current})`)
    .join('\n');

  const body = `# ${ORG_NAME}

> ${ORG_DESCRIPTION}

Sitio: ${SITE_URL}

## Servicios

${servicesBlock}

## Blog

${postsBlock || '(sin notas publicadas todavía)'}

## Contacto

- Email: hola@sombrerorosa.com
- Teléfono / WhatsApp: +54 11 7246 5685
- Ubicación: Buenos Aires, Argentina
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
