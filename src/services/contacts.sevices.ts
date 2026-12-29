import { ConflictError, NotFoundError } from "../errors.js";
import { ValidationError } from "../errors.js";
import type {IContactsRepository, IContactQueryParameters} from "../repositories/interfaces/contacts.repository.interface.js";
import type { createContactDto, updateContactDto } from "./dto/contact.dto.js";


export const contactsService = (contactsRepo : IContactsRepository) => ({

    async getContacts(query?: IContactQueryParameters) {
        return contactsRepo.getAllContacts(query)
    },

    async getContact(id : string){   
        const contact = await contactsRepo.getContact(id)
        if (!contact){
            throw new NotFoundError("Contacto no encontrado")
        }
        return contact     
    },

    async createContact(data : createContactDto){
        return contactsRepo.createContact(data)
    },

    async updateContact(id: string , info : updateContactDto){
        if (!info || Object.keys(info).length === 0 ){
            throw new ValidationError("Debe actualizarse al menos un campo")
        }

        const contact = await contactsRepo.getContact(id)
        if (!contact){
            throw new NotFoundError("Contacto no existe")
        }


        const updatedContact = await contactsRepo.updateContact(id, info)
        return updatedContact
    },

    async deleteContact(id : string){
        const contact = await contactsRepo.getContact(id)
        if (!contact){
            throw new NotFoundError("No se puede eliminar el contacto porque no existe.")
        }
        return contactsRepo.deleteContact(id)
    },

    async assignTagToContact(contactId: string, tagId : string ){
        const contact = await contactsRepo.getContact(contactId)
        if (!contact){
            throw new NotFoundError("No se puede eliminar el contacto porque no existe.")
        }
        return contactsRepo.assignTagToContact(contactId, tagId)
    },

    async unassignTagFromContact(contactId: string, tagId : string){
        const contact = await contactsRepo.getContact(contactId)
        if (!contact){
            throw new NotFoundError("No se puede eliminar el contacto porque no existe.")
        }
        return contactsRepo.unassignTagFromContact(contactId, tagId)
    }

})