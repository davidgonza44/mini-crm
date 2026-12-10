import { param, body, checkExact } from "express-validator";


export const getContactValidator = () => {
    return param("id").isUUID()
}

export const deleteContactValidator = () => {
    return param("id").isUUID()
}

export const updateContactValidator = () => {
    const validations = [
        param("id").notEmpty().isUUID()
        .bail(),
        body("email").optional().notEmpty().isEmail() , 
        body("name").optional().notEmpty().isString(), 
        body("phone").optional().notEmpty().isString(),
        body("companyId").optional().isUUID(),
        checkExact()
    ]

    return validations
}

export const createContactValidator = () => {
    const validations = [
        body("email").notEmpty().isEmail() , 
        body("name").notEmpty().isString(), 
        body("phone").notEmpty().isString(),
        body("companyId").optional().isUUID(),
        checkExact()
    ]

    return validations
}