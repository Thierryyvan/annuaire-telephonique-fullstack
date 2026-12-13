import axios from 'axios'

export const http = axios.create({
    baseURL: '/api',
    headers: { 'content-Type': 'application/json' }
})

http.interceptors.response.use(
    (res) => res,
    (err) => {
        console.error('API error:', err.response?.data || err.message)
        return Promise.reject(err)
    }
)