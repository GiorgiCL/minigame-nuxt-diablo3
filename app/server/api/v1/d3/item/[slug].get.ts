import { defineEventHandler, getRouterParam } from 'h3'

export default defineEventHandler((event) => {
    const slug = getRouterParam(event, 'slug') ?? 'unknown'

    return {
        id: slug,
        name: 'Corrupted Ashbringer',
        type: 'Two-Handed Sword',
        damage: '100-200'
    }
})
