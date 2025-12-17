import { defineEventHandler } from 'h3'

export default defineEventHandler(() => {
    return {
        battleTag: 'TestUser#1234',
        paragonLevel: 100,
        heroes: []
    }
})
