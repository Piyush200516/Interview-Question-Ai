import { api, getApiErrorMessage } from "@/lib/api.client.js"

export async function register({ username, email, password }) {
    try {
        const response = await api.post("/api/auth/register", {
            username,
            email,
            password
        })

        return response.data
    } catch (error) {
        throw new Error(getApiErrorMessage(error, "Registration failed"))
    }

}

export async function login({ email, password }) {
    try {
        const response = await api.post("/api/auth/login", {
            email,
            password
        })

        return response.data
    } catch (error) {
        throw new Error(getApiErrorMessage(error, "Login failed"))
    }

}

export async function logout() {
    try {
        const response = await api.get("/api/auth/logout")

        return response.data
    } catch (error) {
        throw new Error(getApiErrorMessage(error, "Logout failed"))
    }
}

export async function getMe() {
    try {
        const response = await api.get("/api/auth/get-me")

        return response.data
    } catch (error) {
        throw new Error(getApiErrorMessage(error, "Failed to load current user"))
    }

}
