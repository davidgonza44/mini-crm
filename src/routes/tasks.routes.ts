import { Router } from "express"
import { prisma } from "../config/database.js"
import { tasksController as controller } from "../container.js"
import {getTaskByIdValidator, getTasksValidator, updateTaskValidator, createTaskValidator, deleteTaskValidator} from "../validators/tasks.validator.js"
import { validateRequest } from "../middlewares/validateRequest.js"

export const tasksRoutes = Router({
    mergeParams: true
})


tasksRoutes.route("/")
    .get(getTasksValidator(), validateRequest ,controller.getTasks)
    .post(createTaskValidator(), validateRequest, controller.createTask)

tasksRoutes.route("/:id")
    .get(getTaskByIdValidator() , validateRequest, controller.getTaskById)
    .put(updateTaskValidator(), validateRequest, controller.updateTask)
    .delete(deleteTaskValidator(), validateRequest, controller.deleteTask)