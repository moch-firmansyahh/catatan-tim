import { CreateNotePayload, HealthResponse, Note } from "@/types/note";
import { getFrontendConfig } from "./config";

interface ApiErrorBody {
  message?: string;
}

interface DataResponse<T> {
  data: T;
}

async function parseErrorMessage(response: Response): Promise<string> {
  try {
    const body = (await response.json()) as ApiErrorBody;
    if (body.message) {
      return body.message;
    }
  } catch {
    return `Permintaan gagal dengan status ${response.status}.`;
  }
  return `Permintaan gagal dengan status ${response.status}.`;
}

export async function fetchHealth(): Promise<HealthResponse> {
  const { apiUrl } = getFrontendConfig();
  const response = await fetch(`${apiUrl}/api/health`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(await parseErrorMessage(response));
  }

  return (await response.json()) as HealthResponse;
}

export async function fetchNotes(): Promise<Note[]> {
  const { apiUrl } = getFrontendConfig();
  const response = await fetch(`${apiUrl}/api/notes`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(await parseErrorMessage(response));
  }

  const body = (await response.json()) as DataResponse<Note[]>;
  return body.data;
}

export async function createNote(payload: CreateNotePayload): Promise<Note> {
  const { apiUrl } = getFrontendConfig();
  const response = await fetch(`${apiUrl}/api/notes`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(await parseErrorMessage(response));
  }

  const body = (await response.json()) as DataResponse<Note>;
  return body.data;
}

export async function deleteNote(id: string): Promise<void> {
  const { apiUrl } = getFrontendConfig();
  const response = await fetch(`${apiUrl}/api/notes/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error(await parseErrorMessage(response));
  }
}
