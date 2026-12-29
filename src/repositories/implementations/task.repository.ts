import { PrismaClient } from "../../../generated/prisma/client.js";
import type { TaskCreateInput, TaskModel, TaskUpdateInput } from "../../../generated/prisma/models.js";
import BaseRepository from "../BaseRepository.js";
import type { ITaskRepository, TaskPage } from "../interfaces/task.repository.interface.js";
import type { ITaskQueryParameters } from "../interfaces/task.repository.interface.js";
import type {CreateTaskPayload} from "../../repositories/interfaces/task.repository.interface.js"

export class TaskRepository extends BaseRepository implements ITaskRepository{

    constructor(prisma: PrismaClient) {
        super(prisma)
    }

    async getAllTasks(query?: ITaskQueryParameters): Promise<TaskPage> {
        const limit = query?.limit ?? this.defaultLimit 
        const results = await this.prismaClient.task.findMany({
            take: Number(limit) + 1 ,
            ...(query?.cursor ? {cursor: {id: query.cursor}} : {} ),
            ...(query?.cursor ? {skip: 1} : {}),
            where: {
                ...(query?.contactId && {contactId: query.contactId})
            },
            orderBy: {id : "asc"}
        })

        const hasMore = results.length > Number(limit)
        const tasks = results.slice(0, limit)
        return {tasks, hasMore, nextCursor : hasMore ? tasks[tasks.length - 1]?.id ?? null : null}   

    }


    async getTask(id: string, contactId?: string): Promise<TaskModel | null> {
        return await this.prismaClient.task.findUnique({
            where: {...(contactId ? {id, contactId} : {id})}
        })
    }

    async createTask(payload: CreateTaskPayload): Promise<TaskModel> {
        const {contactId, ...taskData} = payload
        return await this.prismaClient.task.create({
            data: {
                ...taskData,
                contact : {
                    connect: { id : contactId}
                }
            },
        })
    }

    async deleteTask(id: string): Promise<TaskModel> {
        return await this.prismaClient.task.delete({
            where: {id}
        })
    }

    async updateTask(id: string, payload: TaskUpdateInput): Promise<TaskModel> {
        return await this.prismaClient.task.update({
            where: {id},
            data: {
                ...payload
            }
        })
    }
}