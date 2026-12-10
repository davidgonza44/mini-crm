import { param, body, checkExact } from "express-validator";

export const getTaskByIdValidator = () => {
    return param("id").isUUID()
}

export const updateTaskValidator = () => {
    const validations = [
        param("id").notEmpty().isUUID().bail(),
        body().custom((value, {req}) => {
            const properties = Object.keys(req.body)
            const cb = (element : string) => ["description", "type", "due_date"].includes(element)
            return properties.some(cb)
        }),
        body("description").optional().isString().bail().isLength({max : 300}),
        body("type").optional().isIn([
            "Email", "Demo", "None", 
            "Lunch", "Meeting", "Follow-up",
            "Thank you", "Ship", "Call"
        ]),
        body("due_date").optional().isISO8601({ strict : true}).bail().matches(/T\d{2}:\d{2}$/),
        checkExact()
    ]
    return validations
}

export const createTaskValidator = () => {
    const validations = [
        body("description").notEmpty().isString().isLength({max: 300}),
        body("type").notEmpty().isIn([ "Email", "Demo", "None", 
            "Lunch", "Meeting", "Follow-up",
            "Thank you", "Ship", "Call"
        ]),
        body("due_date").notEmpty().isISO8601({ strict : true}).bail().matches(/T\d{2}:\d{2}$/),
        checkExact()
    ]
    return validations
}

export const deleteTaskValidator = () => {
    return param("id").isUUID()
}
