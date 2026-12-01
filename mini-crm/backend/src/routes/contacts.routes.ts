import { Router } from "express";
import { deleteContact, getContacts, getContactsById, updateContact } from "../controllers/contacts.controllers.js";
import { createContact } from "../controllers/contacts.controllers.js";


const contactsRoutes = Router({
    mergeParams: true
})

contactsRoutes.route("/")
    .get(getContacts)
    .post(createContact)

contactsRoutes.route("/:id")
    .get(getContactsById)
    .put(updateContact)
    .delete(deleteContact)









export default contactsRoutes