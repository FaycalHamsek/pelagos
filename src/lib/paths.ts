const EXTERNAL_PROTOCOL_RE = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;

function normalizeBase(base?: string): string {
  const raw = base ?? (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) ?? '/';
  if (!raw || raw === '/') return '/';
  const withLeading = raw.startsWith('/') ? raw : `/${raw}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export function withBase(path: string, base?: string): string {
  if (!path || path.startsWith('#') || EXTERNAL_PROTOCOL_RE.test(path)) {
    return path;
  }

  const normalizedBase = normalizeBase(base);
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;

  if (normalizedBase === '/') {
    return cleanPath === '' ? '/' : `/${cleanPath}`;
  }

  return cleanPath === '' ? normalizedBase : `${normalizedBase}${cleanPath}`;
}

export function stripBase(pathname: string, base?: string): string {
  const normalizedBase = normalizeBase(base);
  let result = pathname || '/';

  if (normalizedBase !== '/') {
    const baseWithoutTrailing = normalizedBase.slice(0, -1);
    if (result === baseWithoutTrailing || result === normalizedBase) {
      result = '/';
    } else if (result.startsWith(normalizedBase)) {
      result = `/${result.slice(normalizedBase.length)}`;
    }
  }

  if (result.length > 1 && result.endsWith('/')) {
    result = result.slice(0, -1);
  }
  return result || '/';
}

export function isActivePath(currentPath: string, targetPath: string, base?: string): boolean {
  const current = stripBase(currentPath, base);
  const target = stripBase(targetPath, base);

  if (target === '/' || target === '/en') {
    return current === target;
  }

  return current === target || current.startsWith(`${target}/`);
}
