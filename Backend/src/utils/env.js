function createEnvError(message, statusCode = 503, code = "SERVICE_CONFIGURATION_ERROR") {
    const error = new Error(message)
    error.statusCode = statusCode
    error.code = code
    return error
}

function getRequiredEnv(name, { message, statusCode = 503, code } = {}) {
    const value = process.env[name]?.trim()

    if (!value) {
        throw createEnvError(
            message || `${name} is missing. Add it to Backend/.env and restart the server.`,
            statusCode,
            code || `MISSING_${name}`
        )
    }

    return value
}

module.exports = {
    createEnvError,
    getRequiredEnv
}
