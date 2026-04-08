import { endpointRegistry, type HttpMethod } from './endpoint-registry';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL ?? 'http://localhost:3000';

type ApiRequest = {
  path: string;
  method?: HttpMethod;
  query?: Record<string, string | number | boolean | undefined>;
  body?: unknown;
  headers?: Record<string, string>;
};

export type ApiErrorCode = 400 | 401 | 403 | 404 | 409 | 422 | 429 | 500;

export class ApiError extends Error {
  status: number;
  code: ApiErrorCode | number;
  details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = status;
    this.details = details;
  }
}

class CookieJar {
  private cookies = new Map<string, string>();

  getCookieHeader() {
    return Array.from(this.cookies.entries())
      .map(([k, v]) => `${k}=${v}`)
      .join('; ');
  }

  absorb(setCookie: string | null) {
    if (!setCookie) return;
    setCookie
      .split(',')
      .map((cookie) => cookie.split(';')[0]?.trim())
      .forEach((pair) => {
        const [name, ...rest] = pair.split('=');
        if (!name || rest.length === 0) return;
        this.cookies.set(name, rest.join('='));
      });
  }

  clear() {
    this.cookies.clear();
  }
}

export const cookieJar = new CookieJar();

const buildUrl = (path: string, query?: ApiRequest['query']) => {
  const url = new URL(path, API_BASE_URL);
  Object.entries(query ?? {}).forEach(([key, value]) => {
    if (value !== undefined) url.searchParams.set(key, String(value));
  });
  return url.toString();
};

export const assertEndpointExists = (path: string, method: HttpMethod) => {
  const found = endpointRegistry.find((e) => e.path === path && e.methods.includes(method));
  if (!found) {
    console.warn(`[api] endpoint not registered: ${method} ${path}`);
  }
};

export async function apiRequest<T>({
  path,
  method = 'GET',
  query,
  body,
  headers,
}: ApiRequest): Promise<T> {
  const url = buildUrl(path, query);
  const cookieHeader = cookieJar.getCookieHeader();

  const response = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(cookieHeader ? { Cookie: cookieHeader } : {}),
      ...headers,
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  cookieJar.absorb(response.headers.get('set-cookie'));

  const text = await response.text();
  const payload = text ? safeJson(text) : null;

  if (!response.ok) {
    throw new ApiError(
      (payload as { message?: string } | null)?.message ?? `Request failed (${response.status})`,
      response.status,
      payload,
    );
  }

  return payload as T;
}

function safeJson(value: string) {
  try {
    return JSON.parse(value);
  } catch {
    return { raw: value };
  }
}
