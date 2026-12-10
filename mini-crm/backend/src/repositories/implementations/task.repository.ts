import { PrismaClient } from "../../../generated/prisma/client.js";
import type { TaskCreateInput, TaskModel, TaskUpdateInput } from "../../../generated/prisma/models.js";
import BaseRepository from "../BaseRepository.js";
import type { ITaskRepository } from "../interfaces/task.repository.interface.js";
import type { ITaskQueryParameters } from "../interfaces/task.repository.interface.js";
import type {CreateTaskPayload} from "../../repositories/interfaces/task.repository.interface.js"

export class TaskRepository extends BaseRepository implements ITaskRepository{

    constructor(prisma: PrismaClient) {
        super(prisma)
    }

    async getAllTasks(query?: ITaskQueryParameters): Promise<TaskModel[]> {
        if (query){
            return await this.prismaClient.task.findMany({
                take: query.limit,
                skip: query.offset,
                where: {
                    ...(query.contactId && {contactId: query.contactId})
                }
            })
        }

        return await this.prismaClient.task.findMany()

    }


    async getTask(id: string, contactId?: string): Promise<TaskModel | null> {
        return await this.prismaClient.task.findUnique({
            where: {...(contactId ? {id, contactId} : {id})}
        })
    }

    async createTask(payload: CreateTaskPayload): Promise<TaskModel> {
        return await this.prismaClient.task.create({
            data: {
                ...payload,
                contact : {
                    connect: { id : payload.contactId}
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