import { Router } from "express";
import { deleteContact, getContacts, getContactsById, updateContact } from "../controllers/contacts.controllers.js";
import { createContact } from "../controllers/contacts.controllers.js";
import { getContactValidator, createContactValidator, updateContactValidator, deleteContactValidator } from "../validators/contacts.validator.js";
import { validateRequest } from "../middlewares/validateRequest.js";

const contactsRoutes = Router({
    mergeParams: true
})

contactsRoutes.route("/")
    .get(getContacts)
    .post(createContactValidator, validateRequest, createContact)

contactsRoutes.route("/:id")
    .get(getContactValidator, validateRequest, getContactsById)
    .put(updateContactValidator, validateRequest, updateContact)
    .delete(deleteContactValidator, validateRequest, deleteContact)









export default contactsRoutes