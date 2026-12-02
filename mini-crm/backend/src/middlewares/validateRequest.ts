import {Result, validationResult} from "express-validator";
import { type Request, type Response, type NextFunction } from "express";
import  {type FieldValidationError, type AlternativeValidationError} from "express-validator";

export const validateRequest = (req : Request , res : Response , next: NextFunction) => {
    const errors = validationResult(req).array();
    if (errors.length > 0) {
        return res.status(400).json({
            message: "Validation errors",
            errors: errors.map((error) => (
                
                {
                    ...(error.type === "field" ? { field: error.path } : {}),
                    message: error.msg
                })
            )
        })
    }

    next()
}