export type ApiError = {
  detail?: string;
  message?: string;
};

const apiBaseUrl =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "http://localhost:8000";

export async function apiFetch<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...init,
    headers: {
      Accept: "application/json",
      ...init?.headers,
    },
  });

  if (!response.ok) {
    let error: ApiError = {};
    try {
      error = (await response.json()) as ApiError;
    } catch {
      // Preserve a useful error when the API does not return JSON.
    }
    throw new Error(
      error.detail ?? error.message ?? `API request failed (${response.status})`,
    );
  }

  return (await response.json()) as T;
}
