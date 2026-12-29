import BaseRepository from "../BaseRepository.js";
import { PrismaClient } from "../../../generated/prisma/client.js";
import type { ContactPage, createContactPayload, IContactQueryParameters, IContactsRepository } from "../interfaces/contacts.repository.interface.js";
import type { ContactCreateInput, ContactModel, ContactUpdateInput } from "../../../generated/prisma/models.js";
import { NotFoundError } from "../../errors.js";
import type { createContactDto } from "../../services/dto/contact.dto.js";
import type { updateContactPayload } from "../interfaces/contacts.repository.interface.js";

export class ContactRepository extends BaseRepository implements IContactsRepository{
    constructor(protected prisma : PrismaClient){
        super(prisma)
    }

    async getAllContacts(query?: IContactQueryParameters): Promise<ContactPage> {
        const searchFilters = query?.search ? {
            OR: [
                {   firstName : {
                        contains: query.search, 
                        mode: "insensitive" as const
                    }
                },
                {
                    email: {
                        some: {
                            email: {
                                contains: query.search,
                                mode: "insensitive" as const
                            }
                        }
                    }
                },
                {
                    lastName: {
                        contains: query.search,
                        mode: "insensitive" as const
                    }
                },
                {
                    company: {
                        is: {
                            name: {
                                contains: query.search,
                                mode: "insensitive" as const
                            }

                        }
                    }
                }
            ]
        } : {}
        const limit = query?.limit  ?? this.defaultLimit 
        const results = await this.prismaClient.contact.findMany({
            take: limit + 1 ,
            ...(query?.cursor ? {cursor : {id : query?.cursor}} : {}),
            ...(query?.cursor ? {skip : 1} : {}),
            where: {
                ...(query?.companyId ? {companyId: query.companyId} : {}),
                ...(query?.status ? {status: query.status} : {}),
                ...(query?.accountManagerId ? {accountManagerId : query.accountManagerId} : {}),
                ...getLastSeenFilter(query?.lastSeen),
                ...(query?.hasPendingTasks !== undefined ? {
                    task : query.hasPendingTasks ?{
                    some: {
                        completed: false
                    }} : {
                        none : {completed: false}
                    }
                } : { }),
                ...(query?.tags ? { tag : {
                    some: {
                        id: {
                            in: query.tags
                        }
                    }
                }
                } : {

                }),
                ...(searchFilters),
                deletedAt: null
            },
            orderBy: {
                ...(query?.sortBy ? {
                    [query.sortBy] : query.sortOrder ?? "asc"
                } : {})
            }
        })

        const contacts = results.slice(0, limit)
        const hasMore = results.length > limit

        return{
            hasMore,
            contacts,
            nextCursor :  hasMore ? contacts[contacts.length -1]?.id ?? null : null
        }
    }

    async getContact(id: string): Promise<ContactModel | null> {
        return this.prismaClient.contact.findUnique({where: {id: id, deletedAt: null}})

    }

    async createContact(payload: createContactPayload): Promise<ContactModel> {
        const {accountManagerId, companyId, email, phone, ...data} = payload
        return await this.prismaClient.contact.create({
            data: {
                ...data,
                accountManager: {
                    connect: {
                        id: accountManagerId
                    }
                },
                ...(companyId ? {company: {
                    connect: {
                        id: companyId
                    }
                }} : {}),
                ...email?.length ? {
                    email: {create: email} 
                } : {},
                ...(phone?.length ? {
                    phone: {
                        create: phone
                    }
                } : {})
            }
        })
    }

    async updateContact(id: string, data:  updateContactPayload): Promise<ContactModel> {
        const {companyId, accountManagerId, tagIds, email, phone,  ...rest} = data

        return this.prismaClient.contact.update({
            where: {id},
            data: {
                ...(tagIds !== undefined ? {tag: {
                    set: tagIds.map(id => ({id}))
                } } : {}),
                ...( accountManagerId !== undefined ? {
                    accountManager: {
                        connect: {
                            id: accountManagerId
                        }
                    }
                } : {}),
                ...(email !== undefined ? {email: {
                    deleteMany: {},
                    create: email
                }} : {}),
                ...( companyId !== undefined ? companyId === null ? {
                    company: {
                        disconnect: true
                    }
                } : {
                    company: {
                        connect: {
                            id: companyId
                        }
                    }
                }: {}),
                ...(phone !== undefined ? {
                    phone: {

                        deleteMany: {},
                        create: phone
                    }
                }: {}),
                ...rest
            }
        })
    }

    async deleteContact(id: string): Promise<ContactModel> {
        return this.prismaClient.contact.update({
            where: {id},
            data: { deletedAt: new Date()}
        })
    }

    async assignTagToContact(contactId: string ,tagId: string) : Promise<ContactModel>{
        return this.prismaClient.contact.update({
            where: {
                id: contactId
            },
            data: {
                tag:{
                    connect: {
                        id: tagId
                    }
                }
            }
        })
    }

    async unassignTagFromContact(contactId: string , tagId: string){
        return this.prismaClient.contact.update({
            where: {
                id: contactId
            },
            data: {
                tag:{
                    disconnect: {
                        id: tagId
                    }
                }
            }
        })
    }
}


function getLastSeenFilter(value: IContactQueryParameters["lastSeen"]){
    if (!value){
        return {}
    }

    const today = new Date()
    today.setHours(0,0,0,0)
    const daysSinceMonday = (today.getDay() + 6) % 7
    const startOfWeek = new Date(today)
    startOfWeek.setDate(today.getDate() - daysSinceMonday)
    const startOfNextWeek = new Date(startOfWeek)
    startOfNextWeek.setDate(startOfWeek.getDate() + 7)

    switch(value){
        case "today":{
            const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1)
            return {
                lastSeen: {
                    gte: today,
                    lt: tomorrow
                }
            }
        }
        case "this_week":{

            return {
                lastSeen: {
                    gte: startOfWeek,
                    lt: startOfNextWeek
                }
            }
        }

        case "before_this_week":{
            return{
                lastSeen: {
                    lt: startOfWeek
                }
            }
        }
        
        case "last_month":{
            const startOfLastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1)
            const startOfThisMonth = new Date(today.getFullYear(), today.getMonth(), 1)
            return{
                lastSeen: {
                    lt: startOfThisMonth,
                    gte: startOfLastMonth
                }
            }
        }

        case "before_last_month":{
            const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1)
            return{
                lastSeen: {
                    lt: lastMonth
                }
            }
        }     

        default:
            return {}
    }


}