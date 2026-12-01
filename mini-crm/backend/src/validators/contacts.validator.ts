import { param, body } from "express-validator";
import { ValidationError } from "../errors.js";


export const getContactValidator = () => {
    return param("id").isUUID()
}

export const deleteContactValidator = () => {
    return param("id").isUUID()
}

export const updateContactValidator = () => {
    const validations = [
        param("id").notEmpty().isUUID(),
        body("email").optional().notEmpty().isEmail() , 
        body("name").optional().notEmpty(), 
        body("phone").optional().notEmpty(),
        body("companyId").optional().isUUID(),
        body().custom((value) => {
            if (Object.keys(value).length === 0 ){
                throw new ValidationError("Debe haber un campo al menos para actualizar")
            }

            const lista = Object.keys(value)
            const isTrue = lista.some((value) => {
                return ["name", "email", "companyId", "phone"].includes(value)
            })

            if (!isTrue){
                throw new ValidationError("Debe haber un campo al menos para actualizar")
            }

        })
    ]

    return validations
}

export const createContactValidator = () => {
    const validations = [
        body("email").notEmpty().isEmail() , 
        body("name").notEmpty(), 
        body("phone").notEmpty(),
        body("companyId").optional().isUUID()
    ]

    return validations
}