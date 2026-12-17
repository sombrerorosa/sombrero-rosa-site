export const SITE_URL = 'https://sombrerorosa.com';
export const ORG_ID = `${SITE_URL}/#organization`;
export const ORG_NAME = 'Sombrero Rosa';
export const ORG_DESCRIPTION = 'Agencia de marketing. Hacemos crecer tu marca, negocio y relación con clientes.';
// Ubicación unificada a propósito (title, meta, footer y JSON-LD usan todos
// "Buenos Aires" sin más detalle): no se lee de settings.address, un campo
// libre de Sanity que había quedado con "Canning, Buenos Aires" y generaba
// inconsistencia entre fuentes.
const ORG_LOCALITY = 'Buenos Aires';

type SiteSettings = {
  email?: string;
  phone?: string;
  instagram?: string;
  tiktok?: string;
} | null | undefined;

export function organizationSchema(settings: SiteSettings) {
  const sameAs = [
    settings?.instagram || 'https://www.instagram.com/sombrerorosa.agencia/',
    'https://www.facebook.com/sombrerorosa.agencia',
    settings?.tiktok,
  ].filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: ORG_NAME,
    description: ORG_DESCRIPTION,
    url: SITE_URL,
    logo: `${SITE_URL}/assets/logo-sombrero-rosa.png`,
    email: settings?.email || 'hola@sombrerorosa.com',
    telephone: settings?.phone || '+54 11 7246 5685',
    address: {
      '@type': 'PostalAddress',
      addressLocality: ORG_LOCALITY,
      addressCountry: 'AR',
    },
    areaServed: 'AR',
    sameAs,
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: ORG_NAME,
    url: SITE_URL,
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function blogPostingSchema(post: {
  title: string;
  excerpt?: string;
  publishedAt?: string;
  author?: string;
}, url: string, imageUrl?: string | null) {
  const isOrgByline = !post.author || post.author === ORG_NAME;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    ...(imageUrl ? { image: [imageUrl] } : {}),
    author: isOrgByline
      ? { '@id': ORG_ID }
      : { '@type': 'Person', name: post.author },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: url,
    url,
  };
}

export function faqPageSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}
