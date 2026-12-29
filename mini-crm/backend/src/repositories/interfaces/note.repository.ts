import type { NoteModel, NoteCreateInput, NoteUpdateInput} from "../../../generated/prisma/models.js"
import type { ICursorPagination } from "./pagination.interface.js";

export interface NotePage{
    notes: NoteModel[];
    nextCursor: string | null;
    hasMore: boolean
}

export interface INoteQueryParameters extends ICursorPagination{
    
}

type excludeNoteRelations = "contact" | "deal"
export type createNotePayload = Omit<NoteCreateInput, excludeNoteRelations> & 
    {contactId: string}

export type CreateNotePayload = {
    contactId: string
    note: string
    activityAt?: Date | null
    attachments?: {
    filename: string
    mimeType: string
    fileSize: number
    resourceType: "image" | "video" | "raw"
    publicId: string,
    secureUrl: string
    }[]
}

export type UpdateNotePayload = Omit<NoteUpdateInput, "contact" | "deal" | "attachment"> & {
    attachmentToAdd?: {
        filename: string,
        mimeType: string,
        fileSize: number,
        publicId: string,
        resourceType: "image" | "video" | "raw"
        secureUrl: string
    }[]
}

export interface INotesRepository{
    getAllNotes(contactId : string, query?: INoteQueryParameters) : Promise<NotePage>
    getNote(id: string) : Promise<NoteModel | null> 
    createNote(payload: CreateNotePayload ) : Promise<NoteModel>
    updateNote(id: string, payload: UpdateNotePayload): Promise<NoteModel>
    deleteNote(id: string) : Promise<boolean>
    deleteAttachment(noteId: string, attachmentId: string ) : Promise<boolean>
}