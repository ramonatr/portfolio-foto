import { useEffect } from 'react';

const SITE = 'Ramona — UX/UI Designer';
const metaDescription = () => document.querySelector('meta[name="description"]');
// Default description from index.html, restored on pages without their own
const DEFAULT_DESCRIPTION = metaDescription()?.getAttribute('content') ?? '';

// Sets the browser tab title and the meta description for the current page
export function usePageMeta(title?: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE}` : SITE;
    metaDescription()?.setAttribute('content', description ?? DEFAULT_DESCRIPTION);
  }, [title, description]);
}
