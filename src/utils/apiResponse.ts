import type { Response } from 'express';
import type { ApiSuccessResponse, ApiErrorResponse } from '../types/api-response-types.js';
import type { cursorPaginationMeta } from '../repositories/interfaces/pagination.interface.js';


export const sendSuccess = <T>(
    res: Response<ApiSuccessResponse<T>>,
    data: T,
    statusCode = 200,
    meta?: cursorPaginationMeta
) => {
    return res.status(statusCode).json({
        success: true,
        data,
        ... (meta && {meta})
    })
}