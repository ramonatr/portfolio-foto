// First sentence of a text, used as a short teaser
export const firstSentence = (text: string) => {
  const match = text.match(/^.*?[.!?](\s|$)/);
  return (match ? match[0] : text).trim();
};

// URL without query, for comparing images
export const baseUrl = (url: string) => url.split('?')[0];

// Set an ImageKit transform; replaces a transform the URL already carries
export const ikTransform = (url: string, tr: string) => {
  const [base, query = ''] = url.split('?');
  const params = query.split('&').filter((p) => p && !p.startsWith('tr='));
  params.push(`tr=${tr}`);
  return `${base}?${params.join('&')}`;
};

// srcset with several widths, so the browser only loads what it needs
export const ikSrcSet = (url: string, widths: number[], quality = 80) =>
  widths.map((w) => `${ikTransform(url, `w-${w},q-${quality}`)} ${w}w`).join(', ');

// Smooth scrolling, unless the visitor asked for reduced motion
export const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
