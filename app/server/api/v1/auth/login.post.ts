export default defineEventHandler(async (event) => {
    const body = await readBody(event)

    const user = {
        id: 1,
        first_name: 'Test',
        last_name: 'User',
        email: body?.email ?? 'test@example.com',
        role: 'user'
    }

    setCookie(event, 'auth', '1', {
        httpOnly: true,
        sameSite: 'lax',
        path: '/'
    })

    return user
})
