import { STORAGE_KEYS } from './storage.util';

export interface ApiError {
  error: string;
  statusCode: number;
}

export class HttpServiceError extends Error {
  constructor(
    public name: string,
    message: string,
    public statusCode: number
  ) {
    super(message);
    this.name = name;
  }
}

export async function handleResponse<T>(
  name: string,
  response: Response
): Promise<T> {
  if (!response.ok) {
    const error = (await response.json().catch(() => ({
      error: 'Error en la solicitud',
      statusCode: response.status,
    }))) as ApiError;
    throw new HttpServiceError(name, error.error, error.statusCode);
  }

  return (await response.json()) as T;
}

export function getHeaders(includeAuth = false): HeadersInit {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  if (includeAuth) {
    const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  return headers;
}

export function getApiBaseUrl(): string {
  return (
    (import.meta.env.VITE_API_URL as string | undefined) ||
    'http://localhost:3000/api'
  );
}
