import type {TaskModel} from "../../../generated/prisma/models.js"
import type {TaskCreateInput, TaskUpdateInput} from "../../../generated/prisma/models/Task.js"

export interface IQueryParameters{
    limit?: number
    offset?: number
}

export interface ITaskQueryParameters extends IQueryParameters{
    contactId?: string
}

export type CreateTaskPayload = Omit<TaskCreateInput, "contact"> & {contactId: string}

export interface ITaskRepository{
    getAllTasks(query?: IQueryParameters): Promise<TaskModel[]>;
    createTask(payload: CreateTaskPayload) : Promise<TaskModel>
    getTask(id : string, contactId ?: string ) : Promise<TaskModel | null>
    updateTask(id : string, payload: TaskUpdateInput) : Promise<TaskModel>
    deleteTask(id: string) : Promise<TaskModel>
}

