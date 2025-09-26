export const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string)?.replace(/\/$/, "") || "http://localhost:3001";

const tokenKey = "auth_token";

export const getToken = () => localStorage.getItem(tokenKey);
export const setToken = (t?: string) => {
  if (t) localStorage.setItem(tokenKey, t);
  else localStorage.removeItem(tokenKey);
};

type Options = RequestInit & { auth?: boolean };

export async function apiFetch<T = unknown>(path: string, opts: Options = {}): Promise<T> {
  const headers = new Headers(opts.headers || {});
  headers.set("Accept", "application/json");
  if (!(opts.body instanceof FormData)) headers.set("Content-Type", "application/json");
  if (opts.auth) {
    const token = getToken();
    if (token) headers.set("Authorization", `Bearer ${token}`);
  }
  const res = await fetch(`${API_BASE_URL}${path}`, { ...opts, headers });
  if (!res.ok) {
    const message = await parseError(res);
    throw new Error(message || `HTTP ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

async function parseError(res: Response) {
  try {
    const data = await res.json();
    return data?.message || data?.error || res.statusText;
  } catch {
    return res.statusText;
  }
}

export const api = {
  get: <T>(path: string, auth = false) => apiFetch<T>(path, { method: "GET", auth }),
  post: <T>(path: string, body?: unknown, auth = false) =>
    apiFetch<T>(path, { method: "POST", body: body ? JSON.stringify(body) : undefined, auth }),
  put: <T>(path: string, body?: unknown, auth = false) =>
    apiFetch<T>(path, { method: "PUT", body: body ? JSON.stringify(body) : undefined, auth }),
  del: <T>(path: string, auth = false) => apiFetch<T>(path, { method: "DELETE", auth }),
};