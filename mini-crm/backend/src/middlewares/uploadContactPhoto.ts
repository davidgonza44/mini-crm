import type{ NextFunction, Request, Response } from "express"
import multer from "multer";

const upload = multer({
    limits: {
        fileSize: 10 * 1024 * 1024
    },
    storage: multer.memoryStorage(),
    fileFilter: (req, file, cb) => {
        const allowed_mimetypes = ["image/jpeg", "image/png", "image/webp"]
        if (!allowed_mimetypes.includes(file.mimetype) ){
            return cb(new Error("Formato de imagen no permitido"))

        }

        cb(null, true)
    }
})

export const uploadContactPhoto = upload.single("photo")