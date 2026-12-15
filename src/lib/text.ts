export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function normalizeSearchText(text: string): string {
  return normalizeText(text)
    .replace(/[-'’`.,:/\\()[\]«»"?!]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenizeSearch(text: string): string[] {
  const normalized = normalizeSearchText(text);
  return normalized ? normalized.split(' ') : [];
}

export function slugify(text: string): string {
  return normalizeText(text)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
