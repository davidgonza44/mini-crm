import { TaskRepository } from "../repositories/implementations/task.repository.js"

export const tasksService = (taskRepo : TaskRepository) => ({

    async getAllTasks(){
        return taskRepo.getAllTasks()
    },

    async getTaskById(id : string){
        const task = await taskRepo.getTask(id)
    },

    async createTask(){

    },

    async updateTask(){

    },

    async deleteTask(){

    }
})