import { defineEventHandler, getCookie, createError } from 'h3'

export default defineEventHandler(() => {
    return { message: 'Hello from API' }
})
