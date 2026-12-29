import BaseRepository from "../BaseRepository.js";
import type {  CreateNotePayload, INotesRepository, NotePage, UpdateNotePayload } from "../interfaces/note.repository.js";
import { CloudinaryDeletionStatus, PrismaClient } from "../../../generated/prisma/client.js";
import type { INoteQueryParameters } from "../interfaces/note.repository.js";
import type { NoteModel } from "../../../generated/prisma/models.js";

export class NoteRepository extends BaseRepository implements INotesRepository{
    constructor(protected prisma : PrismaClient){
        super(prisma)
    }

    async getAllNotes(contactId : string , query?: INoteQueryParameters) : Promise<NotePage>{
        const limit = query?.limit  ?? this.defaultLimit 
        const result = await this.prisma.note.findMany({
            take: limit + 1,
            ...(query?.cursor ? {cursor : {id : query?.cursor}} : {}),
            ...(query?.cursor ? {skip : 1} : {}),
            where: {
                contactId
            },
            orderBy: [
                {createdAt: 'desc'},
                {id: "desc"}
            ]
        })
        const notes = result.slice(0, limit)
        const hasMore = result.length > limit
        return {
            hasMore,
            notes,
            nextCursor: hasMore ? notes[notes.length - 1]?.id ?? null : null
        }
    }

    async getNote(id: string){
        return this.prismaClient.note.findUnique({
            where: {
                id
            }
        })
    }

    async createNote(payload: CreateNotePayload): Promise<NoteModel>{
        const {contactId, attachments, ...data} = payload
        return this.prismaClient.note.create({
            data: {
                ...data,
                contact: {
                    connect: {
                    id: contactId
                    }
                },
                ...(attachments?.length ? {
                    attachment: {
                        create: attachments.map(({secureUrl, ...attachment}) => ({
                            ...attachment,
                            url: secureUrl
                        }))
                    }
                } : {})
            }
        })
    }

    async updateNote(id : string , payload: UpdateNotePayload){
        const {attachmentToAdd, ...data} = payload
        return this.prismaClient.note.update({
            where: {id},
            data: {
                ...data,
                ...(attachmentToAdd?.length ? {
                    attachment: {
                        create: attachmentToAdd.map(({secureUrl, ...attachment}) => ({
                            ...attachment,
                            url: secureUrl
                        }))
                    }
                }: {})
            }
        })
    }

    async deleteNote(id : string){
        return this.prismaClient.$transaction(async(tx) => {
            const note = await tx.note.findUnique({
                where: {
                    id
                },
                select: {
                    attachment:{
                        select: {
                            publicId: true,
                            resourceType: true
                        }
                    }
                }
            })

            if (!note) return false
            if (note.attachment.length > 0){
                await tx.cloudinaryDeletionJob.createMany({
                    data: note.attachment.map((attachment) => ({
                        publicId: attachment.publicId,
                        resourceType: attachment.resourceType,
                        status: CloudinaryDeletionStatus.PENDING
                    }))
                })
            }

            await tx.note.delete({
                where: {
                    id
                }
            })
            return true
        })
    }

    async deleteAttachment(noteId: string, attachmentId: string){
        return this.prismaClient.$transaction(async(tx) => {
            const attachment = await tx.attachment.findFirst({
                where:{
                    id: attachmentId,
                    noteId
                }
            })
            if (!attachment){
                return false
            }

            await tx.cloudinaryDeletionJob.create({
                data: {
                    publicId: attachment.publicId,
                    resourceType: attachment.resourceType,
                    status: CloudinaryDeletionStatus.PENDING
                }
            })

            await tx.attachment.delete({
                where: {
                    id: attachmentId,
                }
            })

            return true
            
        })

    }

}