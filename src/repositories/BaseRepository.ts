import type { PrismaClient } from "../../generated/prisma/client.js"

export default class BaseRepository{
    
    protected defaultLimit: number 


    constructor(protected prismaClient: PrismaClient){
        this.defaultLimit = 10
    }
}