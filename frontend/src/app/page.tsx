"use client";

import { useCallback, useEffect, useState } from "react";
import { NoteForm } from "@/components/NoteForm";
import { NoteList } from "@/components/NoteList";
import { createNote, deleteNote, fetchHealth, fetchNotes } from "@/lib/api";
import { getFrontendConfig } from "@/lib/config";
import { CreateNotePayload, Note } from "@/types/note";

export default function HomePage() {
  const [appName, setAppName] = useState("Catatan Tim");
  const [frontendEnv, setFrontendEnv] = useState("development");
  const [backendEnv, setBackendEnv] = useState<string | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadInitialData = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const config = getFrontendConfig();
      setFrontendEnv(config.appEnv);

      const [health, fetchedNotes] = await Promise.all([fetchHealth(), fetchNotes()]);
      setAppName(health.appName);
      setBackendEnv(health.environment);
      setNotes(fetchedNotes);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Gagal terhubung ke server. Pastikan back-end sedang berjalan.";
      setErrorMessage(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadInitialData();
  }, [loadInitialData]);

  async function handleCreateNote(payload: CreateNotePayload): Promise<void> {
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const created = await createNote(payload);
      setNotes((previous) => [created, ...previous]);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Gagal menambahkan catatan.";
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleDeleteNote(id: string): Promise<void> {
    setDeletingId(id);
    setErrorMessage(null);

    try {
      await deleteNote(id);
      setNotes((previous) => previous.filter((note) => note.id !== id));
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Gagal menghapus catatan.";
      setErrorMessage(message);
    } finally {
      setDeletingId(null);
    }
  }

  const activeEnv = backendEnv ?? frontendEnv;
  const isProduction = activeEnv.toLowerCase() === "production";

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <header className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">{appName}</h1>
          <p className="mt-1 text-sm text-slate-500">
            Aplikasi catatan sederhana dengan penerapan Codebase, Dependencies, dan Config.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide ${
              isProduction
                ? "bg-emerald-100 text-emerald-800"
                : "bg-blue-100 text-blue-800"
            }`}
          >
            ENV: {activeEnv}
          </span>
        </div>
      </header>

      {errorMessage && (
        <div
          role="alert"
          className="mb-6 flex items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          <span>{errorMessage}</span>
          <button
            type="button"
            onClick={() => void loadInitialData()}
            className="shrink-0 rounded-md bg-red-100 px-2.5 py-1 text-xs font-medium text-red-800 hover:bg-red-200"
          >
            Coba Lagi
          </button>
        </div>
      )}

      <section className="mb-8">
        <NoteForm onSubmit={handleCreateNote} isSubmitting={isSubmitting} />
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Daftar Catatan</h2>
          <span className="text-xs font-medium text-slate-500">
            Total: {notes.length} catatan
          </span>
        </div>
        <NoteList
          notes={notes}
          isLoading={isLoading}
          deletingId={deletingId}
          onDelete={handleDeleteNote}
        />
      </section>
    </main>
  );
}
