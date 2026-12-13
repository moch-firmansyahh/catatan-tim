import { NextFunction, Request, Response } from "express";
import { env } from "../config/env";
import { AppError } from "../middlewares/error.middleware";
import { NoteRepository } from "../repositories/note.repository";

const MAX_TITLE_LENGTH = 100;
const MAX_CONTENT_LENGTH = 1000;

function validateNoteInput(body: unknown): { title: string; content: string } {
  if (typeof body !== "object" || body === null) {
    throw new AppError("Body request harus berupa objek JSON.", 400);
  }

  const record = body as Record<string, unknown>;
  const rawTitle = record.title;
  const rawContent = record.content;

  if (typeof rawTitle !== "string" || typeof rawContent !== "string") {
    throw new AppError("Judul dan isi catatan wajib berupa teks.", 400);
  }

  const title = rawTitle.trim();
  const content = rawContent.trim();

  if (title.length < 1 || title.length > MAX_TITLE_LENGTH) {
    throw new AppError(
      `Judul catatan wajib diisi dengan panjang 1 sampai ${MAX_TITLE_LENGTH} karakter.`,
      400
    );
  }

  if (content.length < 1 || content.length > MAX_CONTENT_LENGTH) {
    throw new AppError(
      `Isi catatan wajib diisi dengan panjang 1 sampai ${MAX_CONTENT_LENGTH} karakter.`,
      400
    );
  }

  return { title, content };
}

export class NoteController {
  private readonly repository: NoteRepository;

  constructor(repository: NoteRepository) {
    this.repository = repository;
  }

  public getAll = (_req: Request, res: Response, next: NextFunction): void => {
    try {
      const notes = this.repository.findAll();
      res.status(200).json({ data: notes });
    } catch (error) {
      next(error);
    }
  };

  public create = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const input = validateNoteInput(req.body);

      if (this.repository.count() >= env.maxNotes) {
        throw new AppError(
          `Batas maksimal ${env.maxNotes} catatan telah tercapai. Hapus catatan lama terlebih dahulu.`,
          409
        );
      }

      const createdNote = this.repository.create(input);
      res.status(201).json({ data: createdNote });
    } catch (error) {
      next(error);
    }
  };

  public remove = (req: Request, res: Response, next: NextFunction): void => {
    try {
      const id = req.params.id?.trim();
      if (!id) {
        throw new AppError("ID catatan wajib disertakan.", 400);
      }

      const deleted = this.repository.deleteById(id);
      if (!deleted) {
        throw new AppError("Catatan tidak ditemukan.", 404);
      }

      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}
