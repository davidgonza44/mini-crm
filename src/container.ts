import { ContactRepository } from "./repositories/implementations/contact.repository.js"
import { contactsService } from "./services/contacts.sevices.js"
import { contactsControllers } from "./controllers/contacts.controllers.js"
import { prisma } from "../../backend/src/config/database.js"
import { TaskRepository } from "./repositories/implementations/task.repository.js"
import { tasksService } from "./services/tasks.service.js"
import { taskControllers } from "./controllers/tasks.controllers.js"
import { NoteRepository } from "./repositories/implementations/note.repository.js"
import { notesService } from "./services/notes.service.js"
import { notesControllers } from "./controllers/notes.controller.js"

// Repos
const contactRepo = new ContactRepository(prisma)
const tasksRepo = new TaskRepository(prisma)
const notesRepo = new NoteRepository(prisma)

// Services
const contactSrv =  contactsService(contactRepo)
const taskSrv = tasksService(tasksRepo)
const noteSrv = notesService(notesRepo)

// Controllers
export const contactController = contactsControllers(contactSrv)
export const tasksController = taskControllers(taskSrv)
export const noteController = notesControllers(noteSrv)
