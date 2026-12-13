import dotenv from "dotenv";

dotenv.config();

export type NodeEnvironment = "development" | "production" | "test";

export interface AppConfig {
  readonly nodeEnv: NodeEnvironment;
  readonly port: number;
  readonly appName: string;
  readonly corsOrigin: string;
  readonly maxNotes: number;
}

const VALID_ENVIRONMENTS: readonly NodeEnvironment[] = [
  "development",
  "production",
  "test",
];

function parseNodeEnv(value: string | undefined): NodeEnvironment {
  const resolved = (value ?? "development").trim();
  if (!VALID_ENVIRONMENTS.includes(resolved as NodeEnvironment)) {
    throw new Error(
      `NODE_ENV tidak valid: "${resolved}". Gunakan development, production, atau test.`
    );
  }
  return resolved as NodeEnvironment;
}

function parsePositiveInt(
  value: string | undefined,
  defaultValue: number,
  name: string,
  max?: number
): number {
  const raw = value?.trim();
  if (!raw) {
    return defaultValue;
  }

  const parsed = Number(raw);
  if (!Number.isInteger(parsed) || parsed < 1 || (max !== undefined && parsed > max)) {
    const rangeMessage = max !== undefined ? `1 sampai ${max}` : "bilangan bulat positif";
    throw new Error(`${name} tidak valid: "${raw}". Harus berupa ${rangeMessage}.`);
  }

  return parsed;
}

function parseRequiredString(value: string | undefined, name: string): string {
  const trimmed = value?.trim();
  if (!trimmed) {
    throw new Error(`${name} wajib diisi pada file .env atau environment variable.`);
  }
  return trimmed;
}

function parseCorsOrigin(value: string | undefined): string {
  const origin = parseRequiredString(value, "CORS_ORIGIN");
  try {
    const url = new URL(origin);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      throw new Error("Protokol harus http atau https.");
    }
    return origin;
  } catch {
    throw new Error(
      `CORS_ORIGIN tidak valid: "${origin}". Contoh yang benar: http://localhost:3000`
    );
  }
}

function loadConfig(): AppConfig {
  try {
    return {
      nodeEnv: parseNodeEnv(process.env.NODE_ENV),
      port: parsePositiveInt(process.env.PORT, 4000, "PORT", 65535),
      appName: parseRequiredString(process.env.APP_NAME, "APP_NAME"),
      corsOrigin: parseCorsOrigin(process.env.CORS_ORIGIN),
      maxNotes: parsePositiveInt(process.env.MAX_NOTES, 50, "MAX_NOTES"),
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Konfigurasi environment tidak valid.";
    console.error(`[CONFIG ERROR] ${message}`);
    process.exit(1);
  }
}

export const env: AppConfig = loadConfig();
