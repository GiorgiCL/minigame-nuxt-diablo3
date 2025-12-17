import { defineEventHandler } from 'h3'

export default defineEventHandler(() => {
    return [
        { id: 1, name: 'Act I' },
        { id: 2, name: 'Act II' },
        { id: 3, name: 'Act III' },
        { id: 4, name: 'Act IV' },
        { id: 5, name: 'Act V' }
    ]
})
