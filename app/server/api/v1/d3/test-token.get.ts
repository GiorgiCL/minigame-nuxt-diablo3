import { defineEventHandler } from 'h3'

export default defineEventHandler(() => {
    return {
        valid: true,
        expires_in: 3600
    }
})
