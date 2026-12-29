import type { Request, Response, NextFunction } from "express"
import {v2 as cloudinary} from "cloudinary"
import 'dotenv/config';

const validateEnv = (name: string) => {
    const env = process.env[name]
    if (!env){
        throw new Error("Falta variable de entorno")
    }
    return env
}

cloudinary.config({
    cloud_name: validateEnv("CLOUDINARY_CLOUD_NAME"),
    api_key: validateEnv("CLOUDINARY_API_KEY"),
    api_secret:validateEnv("CLOUDINARY_API_SECRET"),
    secure: true
})

export const uploadImageToCloudinary = (req : Request, res : Response, next: NextFunction)  => {
    if (!req.file){
        return res.status(400).json({ message: "Falta el archivo photo" });
    }
    
    const stream = cloudinary.uploader.upload_stream({folder: "contacts"}, 
    (error, result) => {
    if (error){
        return next(error)
    }

    if (!result){
        return next(new Error("Cloudinary no devolvio el archivo"))
    }

    res.locals.cloudinaryUpload = result
    next()
    }).end(req.file?.buffer)

    stream.on("error", (steamError) => {
        next(steamError)
    })
}