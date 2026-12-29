import { param, body, checkExact, query } from "express-validator";
import { Status, TaskType} from "../../generated/prisma/client.js";



export const getTasksValidator = () => {
    const validations = checkExact([
        query("limit").optional().isInt({
            min: 1,
            max: 100
        }),
        query("cursor").optional().isUUID(),

    ], {locations : ["query"]})

    return validations
}

export const getTaskByIdValidator = () => {
    return param("taskId").isUUID()
}

export const updateTaskValidator = () => {
    const validations = [
        param("taskId").notEmpty().bail().isUUID(),
        body().custom((value, {req}) => {
            const properties = Object.keys(req.body)
            const cb = (element : string) => ["description", "type", "dueDate"].includes(element)
            return properties.some(cb)
        }),
        body("description").optional().isString().bail().isLength({max : 300}),
        body("type").optional().isIn(Object.values( TaskType)),
        body("dueDate").optional().isISO8601({ strict : true}).bail().matches(/T\d{2}:\d{2}$/).toDate(),
        checkExact()
    ]
    return validations
}

export const createTaskValidator = () => {
    const validations = [
        param("contactId").isUUID(),
        body("description").notEmpty().isString().isLength({max: 300}),
        body("type").notEmpty().isIn([ "Email", "Demo", "None", 
            "Lunch", "Meeting", "Follow-up",
            "Thank you", "Ship", "Call"
        ]),
        body("dueDate").notEmpty().isISO8601({ strict : true}).bail().matches(/T\d{2}:\d{2}$/).toDate(),
        checkExact()
    ]
    return validations
}

export const deleteTaskValidator = () => {
    return param("taskId").isUUID()
}
