import { Router } from "express";
import { getContactValidator, createContactValidator, updateContactValidator, deleteContactValidator, contactIdValidator } from "../validators/contacts.validator.js";
import { validateRequest } from "../middlewares/validateRequest.js";
import { uploadContactPhoto } from "../middlewares/uploadContactPhoto.js";
import { validateImageContent } from "../middlewares/validateImageContent.js";

import { contactController as controller, tasksController, noteController } from "../container.js";
import { uploadImageToCloudinary } from "../middlewares/uploadToCloudinary.js";
import { createTaskValidator, deleteTaskValidator, getTasksValidator, updateTaskValidator } from "../validators/tasks.validator.js";


const contactsRoutes = Router({
    mergeParams: true
})

contactsRoutes.route("/")
    .get(controller.getContacts)
    .post(createContactValidator(), validateRequest, controller.createContact)

contactsRoutes.route("/:id")
    .get(getContactValidator(), validateRequest, controller.getContactsById)
    .put(updateContactValidator(), validateRequest, controller.updateContact)
    .delete(deleteContactValidator(), validateRequest, controller.deleteContact)

contactsRoutes.route("/:contactId/photos")
    .post(contactIdValidator(), validateRequest, uploadContactPhoto, validateImageContent, uploadImageToCloudinary, controller.saveContactPhoto)


contactsRoutes.route("/:contactId/notes")
    .post(noteController.createNote)
    
    

contactsRoutes.route("/:contactId/tags/:tagId")
    .put(controller.assignTagToContact)
    .delete(controller.unassignTagFromContact)


contactsRoutes.route("/:contactId/tasks")
    .post(createTaskValidator() ,validateRequest, tasksController.createTask)
    .get(contactIdValidator(), getTasksValidator() ,validateRequest, tasksController.getTasks)

contactsRoutes.route("/:contactId/task/:taskId")
    .put(contactIdValidator(), updateTaskValidator(), validateRequest, tasksController.updateTask)
    .delete(contactIdValidator(), deleteTaskValidator(), validateRequest, tasksController.deleteTask)




export default contactsRoutes