import { defineEventHandler, getCookie, createError } from 'h3'

export default defineEventHandler((event) => {
    const auth = getCookie(event, 'auth')
    if (!auth) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Not authenticated'
        })
    }

    return {
        id: 1,
        first_name: 'Test',
        last_name: 'User',
        email: 'test@example.com'
    }
})
