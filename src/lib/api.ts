export const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string)?.replace(/\/$/, "") || "http://localhost:3001";

const tokenKey = "auth_token";

export const getToken = () => localStorage.getItem(tokenKey);
export const setToken = (t?: string) => (t ? localStorage.setItem(tokenKey, t) : localStorage.removeItem(tokenKey));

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
    let msg = res.statusText;
    try {
      const data = await res.json();
      msg = (data as any)?.message || (data as any)?.error || msg;
    } catch {}
    throw new Error(msg || `HTTP ${res.status}`);
  }
  return (res.status === 204 ? undefined : await res.json()) as T;
}

export const api = {
  get: <T>(path: string, auth = false) => apiFetch<T>(path, { method: "GET", auth }),
  post: <T>(path: string, body?: unknown, auth = false) =>
    apiFetch<T>(path, { method: "POST", body: body ? JSON.stringify(body) : undefined, auth }),
  put: <T>(path: string, body?: unknown, auth = false) =>
    apiFetch<T>(path, { method: "PUT", body: body ? JSON.stringify(body) : undefined, auth }),
  del: <T>(path: string, auth = false) => apiFetch<T>(path, { method: "DELETE", auth }),
};