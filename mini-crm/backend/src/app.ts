dotenv.config()
import express, {type Express, type Response, type Request, urlencoded} from "express"
import cookieParser from "cookie-parser"
import cors from "cors" 
import contactsRoutes from "./routes/contacts.routes.js"
import dotenv from "dotenv"

const app: Express = express()
app.use(express.json())
app.use(cookieParser())
app.use(urlencoded({
    extended: false
}))

app.use(cors())

app.use("/contacts", contactsRoutes)

app.listen(3000, () => {
    console.log("Servidor escuchando")
})