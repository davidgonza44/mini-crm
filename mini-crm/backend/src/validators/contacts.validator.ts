import { param, body, query, checkExact } from "express-validator";
import { Identity, EmailPhoneNumberTypes, Status   } from "../../generated/prisma/client.js";

export const contactIdValidator = () => {
    return param("contactId").isUUID()
}

export const getContactsValidator = () => {
    const validations = [
        query("limit").optional().isInt({
            min: 1,
            max: 20
        }).toInt(),
        query("cursor").optional().isUUID(),
        query("accountManagerId").optional().isUUID(),
        query("companyId").optional().isUUID(),
        query("sortBy").optional().isIn(["firstName", "lastName", "lastSeen" ]),
        query("sortOrder").optional().isIn(["asc", "desc"]),
        query("status").optional().isIn(Object.values(Status)),
        query("tags").optional().isString().trim().customSanitizer((value : string) => 
            value.split(",").filter(Boolean)

        ),
        query("lastSeen")
        .optional()
        .isIn(["today", "this_week", "before_this_week" ,"last_month", "before_last_month"]),
        query("hasPendingTasks").optional().isBoolean().toBoolean(),
        query("tags.*", "cada tag debe ser un uuid valido").isUUID(),
        query("search", "el termino de busqueda debe ser un string")
        .optional({values: "falsy"})
        .isString()
        .bail()
        .trim()
        .isLength({max: 100})
    ]
    return validations
}

export const getContactValidator = () => {
    return param("id").isUUID()
}

export const deleteContactValidator = () => {
    return param("id").isUUID()
}

export const updateContactValidator = () => {
    const validations = [
        body("lastName").optional().isLength({max: 40}).trim(),
        body("firstName").optional().isLength({max: 40}).trim(),
        body("title").optional().isLength({max: 40}).trim(),
        body("identity", "Identidad No Valida").isIn(Object.values(Identity)),
        body("photo", "Photo debe ser un objeto").optional().isObject({strict : true}).bail(),
        body("email").optional().isArray(),
        body("email.*.email", "email invalido").isEmail().toLowerCase(),
        body("email.*.type").optional().isIn(Object.values(EmailPhoneNumberTypes)),
        body("companyId").optional().isString().trim().isUUID(),
        body("accountManagerId").optional().isString().trim().isUUID(),
        body("photo.url")
            .if(body("photo").exists())
            .isURL({
                protocols: ["https"], require_protocol: true,
            }),
        body("photo.publicId")
            .if(body("photo").exists())
            .isString()
            .notEmpty(),
        body("backgroundInfo").optional().isLength({max: 400}),
        body("status").optional().isIn(["NONE", "COLD", "WARM", "HOT", "INCONTRACT"]),
        body("linkedinUrl").optional().isURL({
            host_whitelist: ["www.linkedin.com", "linkedin.com"],
            protocols: ["https"],
            require_protocol: true
        }),
        body("hasNewsletter").optional().isBoolean().toBoolean(),
        body("phone").optional().isArray({min: 1}),
        body("phone.*.number", "Numero de Tlf Invalido").isMobilePhone(["es-VE"], {
            strictMode: true
        }),
        body("phone.*.type", "Tipo de Telefono").optional().isIn(Object.values(EmailPhoneNumberTypes)),
        
    ]
    return validations
}

export const createContactValidator = () => {
    const validations = [
        body("identity", "Identidad No Valida").isIn(Object.values(Identity)) , 
        body("firstName").notEmpty().isString().isLength({max: 40}), 
        body("lastName").notEmpty().isString().isLength({max: 40}),
        body("email").optional().isArray(),
        body("email.*.email", "email invalido").isEmail().toLowerCase(),
        body("email.*.type").optional().isIn(Object.values(EmailPhoneNumberTypes)),
        body("linkedinUrl").optional().isURL({
            protocols: ["https"], require_protocol: true,
            host_whitelist: ["www.linkedin.com", "linkedin.com"]
        }),
        body("title").optional().isString().isLength({max: 20}).isString().trim(),
        body("companyId").optional().isUUID(),
        body("accountManagerId").isUUID(),
        body("phone").optional().isArray({min: 1}),
        body("phone.*.number", "Numero de Tlf Invalido").isMobilePhone(["es-VE"], {
            strictMode: true
        }),
        body("phone.*.type", "Tipo de Telefono").optional().isIn(Object.values(EmailPhoneNumberTypes)),
        body("photo", "Photo debe ser un objeto").optional().isObject({strict : true}).bail(),
        body("photo.url")
            .if(body("photo").exists())
            .isURL({
                protocols: ["https"], require_protocol: true,
            }),
        body("photo.publicId")
            .if(body("photo").exists())
            .isString()
            .notEmpty(),
        body("hasNewsletter").optional().isBoolean().toBoolean(),
        body("backgroundInfo").optional().isString().isLength({max: 300}),
        
        checkExact()
    ]

    return validations
}

