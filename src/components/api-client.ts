export class ApiError extends Error {
 constructor(message: string, public code?: string, public status?: number, public retryable?: boolean, public taskId?: string) { super(message); this.name = 'ApiError'; }
}
const fallbackMessage = 'Something went wrong.';
function record(value: unknown): Record<string, unknown> {
 return value !== null && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : {};
}
function text(value: unknown) { return typeof value === 'string' && value.trim() ? value : undefined; }
export function apiErrorFromBody(body: unknown, status?: number, fallback = fallbackMessage) {
 const data = record(body), nested = record(data.error);
 const retryable = typeof data.retryable === 'boolean' ? data.retryable : typeof nested.retryable === 'boolean' ? nested.retryable : undefined;
 return new ApiError(text(data.message) ?? text(data.error) ?? text(nested.message) ?? fallback,
  text(data.code) ?? text(nested.code), status, retryable, text(data.task_id) ?? text(nested.task_id));
}
export async function api<T>(path: string, options?: RequestInit): Promise<T> {
 const response = await fetch(path, { credentials: 'same-origin', ...options, headers: { ...(options?.body && !(options.body instanceof FormData) ? { 'Content-Type': 'application/json' } : {}), ...options?.headers } });
 if (response.status === 204 && response.ok) return undefined as T;
 let data: unknown;
 try { data = await response.json(); }
 catch { throw apiErrorFromBody(undefined, response.status); }
 if (!response.ok) throw apiErrorFromBody(data, response.status);
 return data as T;
}
export function errorMessage(error: unknown) { return error instanceof Error ? error.message : 'Something went wrong.'; }
