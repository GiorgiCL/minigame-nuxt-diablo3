export default defineEventHandler(async (event) => {
    const body = await readBody(event)

    const user = {
        id: 2,
        first_name: body?.first_name ?? 'New',
        last_name: body?.last_name ?? 'User',
        email: body?.email ?? 'new@example.com',
        role: 'user'
    }

    setCookie(event, 'auth', '1', {
        httpOnly: true,
        sameSite: 'lax',
        path: '/'
    })

    return user
})
