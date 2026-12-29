export interface ICursorPagination{
    limit?: number;
    cursor?: string
}

export interface cursorPaginationMeta{
    nextCursor: string | null,
    hasMore: boolean,
    limit?: number
}

 