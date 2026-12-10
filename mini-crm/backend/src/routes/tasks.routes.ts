import { Router } from "express"
import { taskControllers } from "../controllers/tasks.controllers.js"
import { TaskRepository } from "../repositories/implementations/task.repository.js"
import { prisma } from "../config/database.js"
import { tasksService } from "../services/tasks.service.js"
import {getTaskByIdValidator,  updateTaskValidator} from "../validators/tasks.validator.js"
import { validateRequest } from "../middlewares/validateRequest.js"

const tasksRoutes = Router({
    mergeParams: true
})

const repository = new TaskRepository(prisma)
const service = tasksService(repository)
const controller = taskControllers(service) 

tasksRoutes.route("/")
    .get(controller.getTasks)

tasksRoutes.route("/:id")
    .get(getTaskByIdValidator , validateRequest, controller.getTaskById)
    .put(updateTaskValidator, validateRequest)