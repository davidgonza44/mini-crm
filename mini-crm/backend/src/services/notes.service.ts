import { Query } from "pg";
import { ConflictError, NotFoundError } from "../errors.js";

import type { INoteQueryParameters, INotesRepository } from "../repositories/interfaces/note.repository.js";
import type { CreateNoteDto, updateNoTeDto } from "./dto/note.dto.js";


export const notesService = (notesRepo : INotesRepository) => ({

    async getNotes(contactId: string , query?: INoteQueryParameters){
        return notesRepo.getAllNotes(contactId, query)
    },

    async getNote(id: string){
        const note = await notesRepo.getNote(id)
        if (!note){
            throw new NotFoundError("La nota no existe")
        }
        return notesRepo.getNote(id)
    },

    async createNote(data: CreateNoteDto){
        return notesRepo.createNote(data)
    },

    async updateNote(id: string , data: updateNoTeDto){
        const note = await notesRepo.getNote(id)
        if (!note){
            throw new NotFoundError("La nota no existe")
        }

        return notesRepo.updateNote(id, data)
    },

    async deleteNote(id: string){
        const note = await notesRepo.getNote(id)

        if (!note) {
            throw new NotFoundError("La nota no existe")
        }
        return notesRepo.deleteNote(id)
    },

    async deleteAttachment(noteId: string, attachmentId: string){
        const result = await notesRepo.deleteAttachment(noteId, attachmentId)
        if (!result ){
            throw new NotFoundError("No existe ese attachment asociado a esa nota")
        }
        return result
    }
})