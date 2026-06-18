import axios from "axios"

const apiBaseUrl = import.meta.env.VITE_API_URL?.trim() || "http://localhost:3000"

export const api = axios.create({
    baseURL: apiBaseUrl,
    withCredentials: true
})

export function getApiErrorMessage(error, fallbackMessage = "Request failed") {
    return error?.response?.data?.message || error?.message || fallbackMessage
}
