"use client";

import { Note } from "@/types/note";

interface NoteListProps {
  notes: Note[];
  isLoading: boolean;
  deletingId: string | null;
  onDelete: (id: string) => Promise<void>;
}

function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return isoDate;
  }

  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export function NoteList({ notes, isLoading, deletingId, onDelete }: NoteListProps) {
  if (isLoading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 shadow-sm">
        Memuat daftar catatan...
      </div>
    );
  }

  if (notes.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-medium text-slate-700">Belum ada catatan.</p>
        <p className="mt-1 text-xs text-slate-500">
          Tambahkan catatan pertama melalui formulir di atas.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {notes.map((note) => {
        const isDeleting = deletingId === note.id;

        return (
          <article
            key={note.id}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <h3 className="break-words text-base font-semibold text-slate-900">
                  {note.title}
                </h3>
                <p className="mt-2 whitespace-pre-wrap break-words text-sm text-slate-600">
                  {note.content}
                </p>
                <p className="mt-3 text-xs text-slate-400">
                  Dibuat pada {formatDate(note.createdAt)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => void onDelete(note.id)}
                disabled={isDeleting}
                className="shrink-0 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isDeleting ? "Menghapus..." : "Hapus"}
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
