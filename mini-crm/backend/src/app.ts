dotenv.config()
import express, {type Express, type Response, type Request, urlencoded} from "express"
import cookieParser from "cookie-parser"
import cors from "cors" 
import contactsRoutes from "./routes/contacts.routes.js"
import dotenv from "dotenv"
import { tasksRoutes } from "./routes/tasks.routes.js"
import 'dotenv/config'; 
import { uploadContactPhoto } from "./middlewares/uploadContactPhoto.js"
import { uploadRoutes } from "./routes/upload.routes.js"
import { fileCleanupJob } from "./workers/cloudinary-deletion.worker.js"

const app: Express = express()
app.use(express.json())
app.use(cookieParser())
app.use(urlencoded({
    extended: false
}))
dotenv.config()

app.use(cors())

app.use("/contacts", contactsRoutes)
app.use("/tasks", tasksRoutes)
app.use("/upload", uploadRoutes)

app.listen(3000, () => {
    console.log("Servidor escuchando")
    fileCleanupJob()
})