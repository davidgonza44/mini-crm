import { Router } from "express"
import { uploadImageToCloudinary } from "../middlewares/uploadToCloudinary.js"
import { uploadContactPhoto } from "../middlewares/uploadContactPhoto.js"
import { validateImageContent } from "../middlewares/validateImageContent.js"
import { contactController } from "../container.js"


export const uploadRoutes = Router({
    mergeParams: true
})


uploadRoutes.route("/")
    .post( uploadContactPhoto , validateImageContent, uploadImageToCloudinary, contactController.saveContactPhoto)