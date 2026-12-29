

export class NotFoundError extends Error{
    constructor(message = "Not Found"){
        super(message)
        this.name = message
    }
}

export class ValidationError extends Error{
    constructor(message : string){
        super(message)
        this.name = "ValidationError"
    }
}


export class ConflictError extends Error{
    constructor(message : string){
        super(message)
        this.name = "ConflictError"
    }
}
