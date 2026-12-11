// Base da API e slug do tenant (o back resolve o tenant SÓ pelo subdomínio).
const envUrl =
  typeof import.meta.env?.VITE_API_URL === 'string'
    ? import.meta.env.VITE_API_URL
    : undefined;
export const apiUrl = envUrl ?? 'http://minha-ong.localhost:3000';

// O back expõe tudo sob o prefixo global /api (app.setGlobalPrefix).
const API_PREFIX = '/api';

export function tenantSlug(hostname: string): string | null {
  const first = hostname.toLowerCase().split('.')[0];
  if (!first || first === 'localhost' || first === 'www') return null;
  if (/^\d+\.\d+\.\d+\.\d+$/.test(hostname)) return null;
  return first;
}

export class ApiError extends Error {
  status: number;
  constructor(status: number, body: string) {
    super(`${status} ${body}`);
    this.status = status;
  }
}

export function slugFromLocation(hostname: string): string | null {
  return tenantSlug(hostname);
}

export async function api<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const token = localStorage.getItem('token');
  const res = await fetch(`${apiUrl}${API_PREFIX}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  if (!res.ok) throw new ApiError(res.status, await res.text());
  return res.json() as Promise<T>;
}
