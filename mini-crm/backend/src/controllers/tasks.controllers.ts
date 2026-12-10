import { type Request, type Response } from "express";
import { tasksService } from "../services/tasks.service.js";

type TaskService = ReturnType<typeof tasksService>

export const taskControllers = (service : TaskService) => ({

    async getTasks(req: Request, res: Response){
        const {limit, offset, contactId} = req.query
        const query = {
            ...(typeof limit === "string" && { limit : Number(limit)}),
            ...(typeof offset === "string" && {offset : Number(offset)}),
            ...(typeof contactId === "string" && {contactId})
        }

        const tasks = await service.getAllTasks(query)
        return res.status(200).json({
            data: {
                tasks
            }
        })
    },
    
    async getTaskById(req : Request<{id : string}>, res : Response){
        const {id} = req.params
        const task = await service.getTaskById(id)
        return res.status(200).json({
            message: "Tarea obtenida",
            data: {task}
        })
        
    },

    async createTask(req: Request, res: Response){
        const { description, dueDate, type, contactId } =  req.body
        const task = await service.createTask({
            description,
            dueDate,
            type,
            contactId
        })

        return res.status(200).json({
            message: "Tarea creada"
        })
    }

})
