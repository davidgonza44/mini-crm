import type {TaskModel} from "../../../generated/prisma/models.js"
import type {TaskCreateInput, TaskUpdateInput} from "../../../generated/prisma/models/Task.js"
import type { ICursorPagination } from "./pagination.interface.js"

export interface ITaskQueryParameters extends ICursorPagination{
    contactId?: string
}

export interface TaskPage{
    tasks: TaskModel[];
    nextCursor: string | null;
    hasMore: boolean
}

export type CreateTaskPayload = Omit<TaskCreateInput, "contact" >  & { contactId: string}

export interface ITaskRepository{
    getAllTasks(query?: ITaskQueryParameters): Promise<TaskPage>;
    createTask(payload: CreateTaskPayload) : Promise<TaskModel>
    getTask(id : string, contactId ?: string ) : Promise<TaskModel | null>
    updateTask(id : string, payload: TaskUpdateInput) : Promise<TaskModel>
    deleteTask(id: string) : Promise<TaskModel>
}

