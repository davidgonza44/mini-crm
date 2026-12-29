import { type Request, type Response } from "express";
import { contactsService } from "../services/contacts.sevices.js";
import { sendSuccess } from "../utils/apiResponse.js";
import type { createContactDto } from "../services/dto/contact.dto.js";

type contactsService = ReturnType<typeof contactsService>


export const contactsControllers = (service: contactsService) => ({

    async getContacts( req : Request, res: Response) {
        const result = await service.getContacts(req.query)
        sendSuccess(res, {
            contacts: result.contacts
        } , 200, {
            hasMore: result.hasMore,
            nextCursor: result.nextCursor
        })
    },
    
    
    async getContactsById( req : Request<{id: string}>, res: Response ) {
        const {id} = req.params
        const contact = await service.getContact(id)
        sendSuccess(res, contact, 200)
    },
    
    async createContact( req : Request<unknown, unknown, createContactDto>, res: Response ) {
        const info = req.body
        const contact = await service.createContact(info)
        sendSuccess(res, contact, 201)
    },
    
    async updateContact( req : Request<{id: string}>, res: Response ) {
        const info = req.body
        const {id}  = req.params
        const contact = await service.updateContact(id, info)
        sendSuccess(res, contact, 200)
    },

    saveContactPhoto(_req : Request, res : Response){
        const result = res.locals.cloudinaryUpload
        sendSuccess(res, result, 201)
    },
    
    async deleteContact( req : Request<{id: string}>, res: Response ) {
        const {id} = req.params
        await service.deleteContact(id)
        sendSuccess(res, null, 200)
    },

    async assignTagToContact( req : Request<{contactId : string, tagId : string}>, res: Response){
        const {contactId, tagId} = req.params
        const contact = await service.assignTagToContact(contactId, tagId)
        return sendSuccess(res, contact, 200)
    },

    async unassignTagFromContact(req : Request<{contactId : string, tagId : string}>, res: Response){
        const {contactId, tagId} = req.params
        const contact = await service.unassignTagFromContact(contactId, tagId)
        return sendSuccess(res, contact, 200)
    }
})

