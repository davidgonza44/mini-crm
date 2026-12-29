import type { NextFunction, Request, Response} from "express"
import {fileTypeFromBuffer, fileTypeFromFile} from 'file-type';

export const validateImageContent = async (req : Request, res: Response, next: NextFunction) => {
    const allowlist = ["image/jpeg", "image/png", "image/webp"]
    if (!req.file){
        return res.status(400).json({
            message: "Bad Request"
        })
    }
    const buffer = req.file.buffer
    const fileType = await fileTypeFromBuffer(buffer)
    const mimetype = fileType?.mime

    if (!fileType || !mimetype || !allowlist.includes(mimetype)){
        return res.status(415).json({
            message: "Formato de imagen no permitido"
        })
    }
    next()
}