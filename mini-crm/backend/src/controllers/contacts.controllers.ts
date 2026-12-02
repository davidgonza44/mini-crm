import { type Request, type Response } from "express";
import { contactsService } from "../services/contacts.sevices.js";


export function getContacts( req : Request, res: Response) {
   
    return res.status(200).json({
        "message": "Lista de contactos",
        "data": {
            "contacts": []
        }
    })
}


export function getContactsById( req : Request, res: Response ) {
    const {id} = req.params
    return res.status(200).json({
        "message": "Contacto obtenido",
        "data": {
            "contactId": id
        }
    })
}

export function createContact( req : Request, res: Response ) {
    const info = req.body
    return res.status(201).json({
        "message": "Contacto creado",
        "data": {
            "body": info
        }
    })
}

export function updateContact( req : Request, res: Response ) {
    const info = req.body
    const {id} = req.params
    return res.status(200).json({
        "message": "Contacto actualizado",
        "data": {
            "body": info,
            "id": id
        }
    })
}

export function deleteContact( req : Request, res: Response ) {
    const {id} = req.params
    return res.status(200).json({
        "message": "Contacto eliminado",
        "data": {
            "contactId": id
        }
    })
}
