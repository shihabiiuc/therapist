import { getCollection, type CollectionEntry } from 'astro:content';

export type Service = CollectionEntry<'services'>;

/** All published services, sorted by `order` and then alphabetically. */
export async function getServices(): Promise<Service[]> {
  const services = await getCollection('services', ({ data }) => !data.draft);
  return services.sort((a, b) => {
    const ao = a.data.order ?? Number.POSITIVE_INFINITY;
    const bo = b.data.order ?? Number.POSITIVE_INFINITY;
    return ao - bo || a.data.title.localeCompare(b.data.title);
  });
}

export const serviceUrl = (service: Service) => `/services/${service.id}/`;
