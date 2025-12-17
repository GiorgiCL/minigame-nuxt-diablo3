import { defineEventHandler, getRouterParam } from 'h3'

export default defineEventHandler((event) => {
    const id = Number(getRouterParam(event, 'id') ?? '1')

    return {
        id,
        name: `Act ${id}`,
        quests: []
    }
})
