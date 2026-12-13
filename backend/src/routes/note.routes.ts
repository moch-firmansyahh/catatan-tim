import { Router } from "express";
import { NoteController } from "../controllers/note.controller";
import { InMemoryNoteRepository } from "../repositories/note.repository";

const noteRepository = new InMemoryNoteRepository();
const noteController = new NoteController(noteRepository);

const noteRouter = Router();

noteRouter.get("/", noteController.getAll);
noteRouter.post("/", noteController.create);
noteRouter.delete("/:id", noteController.remove);

export { noteRouter };
