import type { TaskType } from "../../../generated/prisma/client.js";


export type createTaskDto = {
    description: string,
    type: TaskType,
    dueDate: Date,
    contactId: string
    completed: boolean
}

export type CreateTaskData = createTaskDto & {
    contactId: string
}

export type updateTaskDto = {
    description ?: string,
    dueDate ?: Date,
    type ?: TaskType
}