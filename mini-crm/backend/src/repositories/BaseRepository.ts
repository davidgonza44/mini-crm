import type { PrismaClient } from "@prisma/client/extension";

export default class BaseRepository{
    
    protected defaultLimit: number 
    protected offset: number

    constructor(protected prismaClient: PrismaClient){
        this.defaultLimit = 10
        this.offset = 0
    }
}