export interface FrontendConfig {
  readonly apiUrl: string;
  readonly appEnv: string;
}

function normalizeApiUrl(rawUrl: string | undefined): string {
  const trimmed = rawUrl?.trim();
  if (!trimmed) {
    throw new Error(
      "NEXT_PUBLIC_API_URL belum diatur. Salin .env.example menjadi .env.local lalu restart server."
    );
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      throw new Error("Protokol tidak valid.");
    }
    return trimmed.replace(/\/+$/, "");
  } catch {
    throw new Error(
      `NEXT_PUBLIC_API_URL tidak valid: "${trimmed}". Gunakan URL lengkap seperti http://localhost:4000.`
    );
  }
}

function resolveAppEnv(rawEnv: string | undefined): string {
  const trimmed = rawEnv?.trim();
  return trimmed || "development";
}

export function getFrontendConfig(): FrontendConfig {
  const apiUrl = normalizeApiUrl(process.env.NEXT_PUBLIC_API_URL);
  const appEnv = resolveAppEnv(process.env.NEXT_PUBLIC_APP_ENV);

  return {
    apiUrl,
    appEnv,
  };
}
