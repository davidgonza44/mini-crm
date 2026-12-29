import cron from 'node-cron';
import { prisma } from '../config/database.js';
import { v2 as cloudinary } from 'cloudinary';


const MAX_ATTEMPTS = 5;
const BATCH_SIZE = 20;


export const fileCleanupJob = async() => {
    let running = false
    
    cron.schedule("*/10 * * * *", async() => {
        if (running) return
        running = true

        try {
        const now = new Date()

        await prisma.cloudinaryDeletionJob.updateMany({
            where: {
                status: "PROCESSING",
                lockedUntil: {lte: now}
            },
            data: {
                status: "PENDING",
                lockedUntil: null
            }
        })

        const jobs = await prisma.cloudinaryDeletionJob.findMany({
            where: {
                status: "PENDING",
                nextAttemptAt: {
                    lte: now
                }
            },
            orderBy: { nextAttemptAt: "asc" },
            take: BATCH_SIZE
        })
    
        if (jobs.length === 0){
            return
        }
    
        for (const job of jobs){

            const claim = await prisma.cloudinaryDeletionJob.updateMany({
                where: {
                    id: job.id,
                    status: "PENDING",
                    nextAttemptAt: {lte: new Date()}
                },
                data: {
                    status: "PROCESSING",
                    lockedUntil: new Date(Date.now() + 10 * 60_000)
                }
            })

            if (claim.count === 0) continue
                try{
                    const result = await cloudinary.uploader.destroy(job.publicId, {
                        resource_type: job.resourceType
                    })
    
                    if (result.result !== "ok" && result.result !== "not found"){
                        throw new Error(`Cloudinary respondió: ${result.result}`)
                    }

                    await prisma.cloudinaryDeletionJob.delete({
                        where: {
                            id: job.id
                        }
                    })

                } catch(error){
                    const delayMs = Math.min( 60000 *  2** (job.attempts + 1 - 1), 24 * 60 * 60_000)
                    await prisma.cloudinaryDeletionJob.update({
                        where:{ 
                            id: job.id
                        },
                        data: {
                            attempts: {increment: 1},
                            status: job.attempts + 1 >= MAX_ATTEMPTS ? "FAILED" : "PENDING",
                            nextAttemptAt: new Date(Date.now() + delayMs),
                            lastError: String(error),
                            lockedUntil: null
                        }
                    })
                }

            }} catch(error){
                console.error("Error ejecutando el worker de limpieza:", error)
            } finally{
                running = false
            }
        
    })
}