import { type Request, type Response } from "express";
import { notesService as notesSrv } from "../services/notes.service.js";
import { sendSuccess } from "../utils/apiResponse.js";
import type { CreateNoteDto, updateNoTeDto } from "../services/dto/note.dto.js";



type NotesService = ReturnType<typeof notesSrv>

export const notesControllers = (service: NotesService) => ({

    async getNotes(req: Request<{contactId: string}, unknown, unknown>, res: Response){
        const {contactId} = req.params
        const result = await service.getNotes(contactId, req.query)

        return sendSuccess(res, result.notes, 200, {
            hasMore: result.hasMore,
            nextCursor: result.nextCursor
        })
        
    },

    async getNote(req: Request<{noteId: string}>, res: Response){
        const result = await service.getNote(req.params.noteId)
        return sendSuccess(res, result, 200)
    },

    async createNote(req: Request<{contactId : string}, unknown, CreateNoteDto>, res: Response){
        const data = req.body
        const result = await service.createNote({...data, contactId : req.params.contactId})
        return sendSuccess(res, result, 201)
    },

    async updateNote(req: Request<{noteId : string}, unknown, updateNoTeDto>, res: Response){
        const data = req.body
        const result = await service.updateNote(req.params.noteId, data)
        return sendSuccess(res, result, 200)
    },

    async deleteNote(req: Request<{noteId : string}, unknown, unknown>, res: Response){
        await service.deleteNote(req.params.noteId)
        return sendSuccess(res, true, 200)
    },

    async deleteAttachment(req : Request<{noteId: string, attachmentId: string}>, res: Response){
        const {noteId, attachmentId} = req.params
        await service.deleteAttachment(noteId, attachmentId)
        return sendSuccess(res, true, 200 )
    }
})