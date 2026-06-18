const { createEnvError } = require("./env")

const DEV_JWT_SECRET = "dev-only-jwt-secret-change-me"

let hasWarnedAboutMissingJwtSecret = false

function getJwtSecret() {
    const secret = process.env.JWT_SECRET?.trim()

    if (secret) {
        return secret
    }

    if (process.env.NODE_ENV !== "production") {
        if (!hasWarnedAboutMissingJwtSecret) {
            hasWarnedAboutMissingJwtSecret = true
            console.warn(
                "JWT_SECRET is missing. Using a development-only fallback secret. Set JWT_SECRET in Backend/.env before production deployment."
            )
        }

        return DEV_JWT_SECRET
    }

    throw createEnvError(
        "JWT_SECRET is missing. Add it to Backend/.env and restart the server.",
        503,
        "MISSING_JWT_SECRET"
    )
}

module.exports = {
    getJwtSecret
}
