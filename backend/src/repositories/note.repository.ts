import { randomUUID } from "node:crypto";
import { CreateNoteInput, Note } from "../types/note";

export interface NoteRepository {
  findAll(): Note[];
  create(input: CreateNoteInput): Note;
  deleteById(id: string): boolean;
  count(): number;
}

export class InMemoryNoteRepository implements NoteRepository {
  private notes: Note[] = [];

  public findAll(): Note[] {
    return [...this.notes];
  }

  public create(input: CreateNoteInput): Note {
    const note: Note = {
      id: randomUUID(),
      title: input.title,
      content: input.content,
      createdAt: new Date().toISOString(),
    };
    this.notes.unshift(note);
    return note;
  }

  public deleteById(id: string): boolean {
    const index = this.notes.findIndex((note) => note.id === id);
    if (index === -1) {
      return false;
    }
    this.notes.splice(index, 1);
    return true;
  }

  public count(): number {
    return this.notes.length;
  }
}
