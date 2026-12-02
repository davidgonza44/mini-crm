import { updateContact } from "../controllers/contacts.controllers.js";
import { ConflictError, NotFoundError } from "../errors.js";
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
    findAll(): Promise<Contact[]>;
    findById(id : string): Promise<Contact>;
    findByEmail(email : string) : Promise<Contact>;
    create(contact : createContactDto) : Promise<Contact>;
    update(id : string , contact: updateContactDto) : Promise<Contact>;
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
        const existingContact = await contactsRepo.findByEmail(contactInfo.email)
        if (existingContact){
            throw new ConflictError("El contacto ya existe")
        }
        return await contactsRepo.create(contactInfo)
    },

    async updateContact(id: string , info : updateContactDto){
        const contact = await contactsRepo.findById(id)
        if (!contact){
            throw new NotFoundError("Contacto no existe")
        }

        if (!info || Object.keys(info).length === 0 ){
            throw new ValidationError("Debe actualizarse al menos un campo")
        }

        const updatedContact = await contactsRepo.update(id, info)
        return updatedContact
    },

    async deleteContact(id : string){
        const contact = await contactsRepo.findById(id)
        if (!contact){
            throw new NotFoundError("No se puede eliminar el contacto porque no existe.")
        }
        await contactsRepo.delete(id)
    },



})