import { TaskRepository } from "../repositories/implementations/task.repository.js"
import { NotFoundError } from "../errors.js"
import type { TaskCreateInput, TaskModel, TaskUpdateInput } from "../../generated/prisma/models.js";
import type { IQueryParameters, ITaskRepository } from "../repositories/interfaces/task.repository.interface.js";
import type { CreateTaskPayload } from "../repositories/interfaces/task.repository.interface.js"

export const tasksService = (taskRepo : ITaskRepository) => ({

    async getAllTasks(query ?: IQueryParameters){
        return taskRepo.getAllTasks(query)
    },

    async getTaskById(id : string){
        const task = await taskRepo.getTask(id)
        if (!task){
            throw new NotFoundError("La tarea no fue encontrada")
        }
        return task
    },

    async createTask(payload: CreateTaskPayload){
        return taskRepo.createTask(payload)
    },

    async updateTask(id : string, payload: TaskUpdateInput){
        const task = await taskRepo.getTask(id)
        if (!task){
            throw new NotFoundError("La tarea no fue encontrada")
        }
        return taskRepo.updateTask(id, payload)
    },

    async deleteTask(id : string){
        const task =  await taskRepo.deleteTask(id)
        if (!task){
            throw new NotFoundError("La tarea no fue encontrada")
        }
        return task
    }
})