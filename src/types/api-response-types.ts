import type { cursorPaginationMeta } from "../repositories/interfaces/pagination.interface.js"

export interface ApiSuccessResponse<T> {
    success: true,
    data: T,
    meta?: cursorPaginationMeta
}


export interface ErrorDetail{
    field?: string,
    message: string
}

export interface ApiErrorResponse<T>{
    success: false,
    error: {
        message: string
        code?: number,
        details?: ErrorDetail[]
    }
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse<T>