// First sentence of a text, used as a short teaser
export const firstSentence = (text: string) => {
  const match = text.match(/^.*?[.!?](\s|$)/);
  return (match ? match[0] : text).trim();
};

// Append an ImageKit transform, respecting an existing query string
export const ikTransform = (url: string, tr: string) =>
  `${url}${url.includes('?') ? '&' : '?'}tr=${tr}`;

// URL without query, for comparing images
export const baseUrl = (url: string) => url.split('?')[0];
