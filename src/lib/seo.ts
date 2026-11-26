import { siteConfig } from '../site.config';

export interface Crumb {
  label: string;
  href: string;
}

/** BreadcrumbList structured data for Google's breadcrumb rich results. */
export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.label,
      item: new URL(crumb.href, siteConfig.url).href,
    })),
  };
}
