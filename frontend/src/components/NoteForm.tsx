"use client";

import { FormEvent, useState } from "react";
import { CreateNotePayload } from "@/types/note";

interface NoteFormProps {
  onSubmit: (payload: CreateNotePayload) => Promise<void>;
  isSubmitting: boolean;
}

const MAX_TITLE_LENGTH = 100;
const MAX_CONTENT_LENGTH = 1000;

export function NoteForm({ onSubmit, isSubmitting }: NoteFormProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [validationError, setValidationError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle) {
      setValidationError("Judul catatan wajib diisi.");
      return;
    }

    if (trimmedTitle.length > MAX_TITLE_LENGTH) {
      setValidationError(`Judul catatan maksimal ${MAX_TITLE_LENGTH} karakter.`);
      return;
    }

    if (!trimmedContent) {
      setValidationError("Isi catatan wajib diisi.");
      return;
    }

    if (trimmedContent.length > MAX_CONTENT_LENGTH) {
      setValidationError(`Isi catatan maksimal ${MAX_CONTENT_LENGTH} karakter.`);
      return;
    }

    setValidationError(null);
    await onSubmit({ title: trimmedTitle, content: trimmedContent });
    setTitle("");
    setContent("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h2 className="mb-4 text-lg font-semibold text-slate-900">Tambah Catatan Baru</h2>

      {validationError && (
        <div
          role="alert"
          className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
        >
          {validationError}
        </div>
      )}

      <div className="mb-4">
        <label htmlFor="note-title" className="mb-1.5 block text-sm font-medium text-slate-700">
          Judul
        </label>
        <input
          id="note-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={MAX_TITLE_LENGTH}
          placeholder="Contoh: Jadwal rapat sprint mingguan"
          disabled={isSubmitting}
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
        />
        <p className="mt-1 text-right text-xs text-slate-400">
          {title.length}/{MAX_TITLE_LENGTH}
        </p>
      </div>

      <div className="mb-5">
        <label htmlFor="note-content" className="mb-1.5 block text-sm font-medium text-slate-700">
          Isi Catatan
        </label>
        <textarea
          id="note-content"
          rows={4}
          value={content}
          onChange={(event) => setContent(event.target.value)}
          maxLength={MAX_CONTENT_LENGTH}
          placeholder="Tulis ringkasan atau informasi penting untuk tim..."
          disabled={isSubmitting}
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
        />
        <p className="mt-1 text-right text-xs text-slate-400">
          {content.length}/{MAX_CONTENT_LENGTH}
        </p>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Menyimpan..." : "Simpan Catatan"}
      </button>
    </form>
  );
}
