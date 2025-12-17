export const useApi = () => {
    const apiCall = async <T = any>(endpoint: string, options: any = {}): Promise<T> => {
        return await $fetch<T>(endpoint, { credentials: 'include', ...options })
    }

    const d3 = {
        testToken: () => apiCall('/api/v1/d3/test-token'),
        getProfile: () => apiCall('/api/v1/d3/profile'),
        getActs: () => apiCall('/api/v1/d3/acts'),
        getAct: (actId: number) => apiCall(`/api/v1/d3/act/${actId}`),
        getItem: (itemSlugAndId: string) => apiCall(`/api/v1/d3/item/${itemSlugAndId}`)
    }

    const hello = () => apiCall('/api/v1/hello')
    const profile = <T = any>() => apiCall<T>('/api/v1/profile')

    return { apiCall, d3, hello, profile }
}
