import { type Request, type Response } from "express";
import { tasksService } from "../services/tasks.service.js";
import type { createTaskDto, updateTaskDto } from "../services/dto/task.dto.js";
import { sendSuccess } from "../utils/apiResponse.js";

type TaskService = ReturnType<typeof tasksService>

export const taskControllers = (service : TaskService) => ({

    async getTasks(req: Request, res: Response){
        const {limit, cursor, contactId} = req.query
        const query = {
            ...(typeof limit === "string" ? { limit : Number(limit)} : {}),
            ...(typeof cursor === "string" ? {cursor :  cursor} : {}),
            ...(typeof contactId === "string" ? {contactId} : {})
        }

        const results = await service.getAllTasks(query)
        return sendSuccess(res, results.tasks, 200, { 
            nextCursor: results.nextCursor,
            hasMore: results.hasMore
        })
    },
    
    async getTaskById(req : Request<{taskId : string}>, res : Response){
        const {taskId} = req.params
        const task = await service.getTaskById(taskId)
        return sendSuccess(res, tasksService, 200)
        
    },

    async createTask(req: Request<{contactId: string}, unknown, createTaskDto>, res: Response){
        
        const task = await service.createTask({
            ...req.body,
            contactId: req.params.contactId
        })

        return sendSuccess(res, task, 201)
    },

    async updateTask (req: Request<{taskId : string}, unknown, updateTaskDto>, res: Response) {
        const {taskId} = req.params
        const task = await service.updateTask(taskId, req.body)

        return sendSuccess(res, task, 200)
    },

    async deleteTask(req: Request<{taskId : string}>, res: Response){
        const {taskId} = req.params
        await service.deleteTask(taskId)

        return sendSuccess(res, null, 200)
    }

})
