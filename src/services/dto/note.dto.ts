import type { Status } from "../../../generated/prisma/enums.js"

export type CreateNoteDto = {
    note: string,
    activityAt?: Date,
    status?: Status,
    contactId: string,
    attachments?: {
    filename: string
    mimeType: string
    fileSize: number
    resourceType: "image" | "video" | "raw"
    publicId: string,
    secureUrl: string
    }[]
}

export type updateNoTeDto = {
    note?: string,
    activityAt?: Date | null,
    status?: Status | null,
    
}
