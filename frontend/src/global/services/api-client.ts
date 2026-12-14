const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";

export async function apiFetch<T>(
  path: string,
  method = "GET",
  body?: unknown,
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error("Impossible de joindre l'API.");
  }

  if (!response.ok) {
    // Nest renvoie message en texte, ou en tableau pour les erreurs de validation
    const error = (await response.json().catch(() => null)) as {
      message?: string | string[];
    } | null;
    throw new Error(
      [error?.message ?? `Erreur ${response.status}`].flat().join(", "),
    );
  }

  return (response.status === 204 ? undefined : await response.json()) as T;
}
