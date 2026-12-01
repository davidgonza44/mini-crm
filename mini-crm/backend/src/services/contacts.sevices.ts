import { updateContact } from "../controllers/contacts.controllers.js";
import { NotFoundError } from "../errors.js";
import { ValidationError } from "../errors.js";

type Contact = {
    id: number,
    name: string,
    email: string,
    phone: string,
    companyId?: number
}

type createContactDto = {
    name: string,
    email: string,
    phone: number,
    companyId: number
}


type updateContactDto = {
    name?: string,
    email?: string,
    phone?: number,
}


interface ContactsRepo{
    findAll(): Contact[];
    findById(id : string): Contact;
    create(contact : createContactDto) : Contact;
    update(id : string , contact: updateContactDto) : Contact;
    delete(id: string) : void;
}


export const contactsService = (contactsRepo : ContactsRepo) => ({
    async getContacts() {
        return await contactsRepo.findAll()
    },

    async getContact(id : string){   
        const contact = await contactsRepo.findById(id)
        if (!contact){
            throw new NotFoundError("Contacto no encontrado")
        }
        return contact     
    },

    async createContact(contactInfo : createContactDto){

    },

    async updateContact(id: string , info : updateContactDto){
        const contact = await contactsRepo.findById(id)
        if (!contact){
            throw new NotFoundError("Contacto no existe")
        }

        if (Object.keys(info).length === 0 || !info){
            throw new ValidationError("Debe actualizarse al menos un campo")
        }

        const updatedContact = await contactsRepo.update(id, info)
        return updatedContact
    },

    async deleteContact(id : string){
        const contact = contactsRepo.findById(id)
        if (!contact){
            throw new NotFoundError("No se puede eliminar el contacto porque no existe.")
        }
        await contactsRepo.delete(id)
    },



})