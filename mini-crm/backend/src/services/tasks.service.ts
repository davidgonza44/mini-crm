import { TaskRepository } from "../repositories/implementations/task.repository.js"
import { NotFoundError } from "../errors.js"
import type { TaskCreateInput, TaskModel, TaskUpdateInput } from "../../generated/prisma/models.js";
import type {  ITaskRepository, ITaskQueryParameters } from "../repositories/interfaces/task.repository.interface.js";
import type { CreateTaskPayload } from "../repositories/interfaces/task.repository.interface.js"
import type { CreateTaskData, createTaskDto, updateTaskDto } from "./dto/task.dto.js";

export const tasksService = (taskRepo : ITaskRepository) => ({

    async getAllTasks(query ?: ITaskQueryParameters){
        if (query?.cursor){
            const cursorTask = await taskRepo.getTask(query.cursor, query.contactId)  
            if (!cursorTask){
                throw new NotFoundError("El cursor no corresponde a una tarea de ese contacto")
            }     
        }
        return taskRepo.getAllTasks(query)
    },

    async getTaskById(id : string){
        const task = await taskRepo.getTask(id)
        if (!task){
            throw new NotFoundError("La tarea no fue encontrada")
        }
        return task
    },

    async createTask(dto: CreateTaskData){
        return taskRepo.createTask(dto)
    },

    async updateTask(id : string, payload: updateTaskDto){
        const task = await taskRepo.getTask(id)
        if (!task){
            throw new NotFoundError("La tarea no fue encontrada")
        }
        return taskRepo.updateTask(id, payload)
    },

    async deleteTask(id : string){
        const task = await taskRepo.getTask(id)
        if (!task){
            throw new NotFoundError("La tarea no fue encontrada")
        }
        await taskRepo.deleteTask(id)
    }
})