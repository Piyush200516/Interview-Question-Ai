const path = require("path")

require("dotenv").config({
    path: path.resolve(__dirname, ".env")
})

const app = require("./src/app")
const prisma = require("./src/config/prisma")

const PORT = Number(process.env.PORT || 3000)

function warnMissingEnvVars() {
    const requiredEnvVars = ["DATABASE_URL", "JWT_SECRET", "GOOGLE_GENAI_API_KEY"]
    const missingEnvVars = requiredEnvVars.filter((name) => !process.env[name]?.trim())

    if (missingEnvVars.length > 0) {
        console.warn(
            `Missing environment variables: ${missingEnvVars.join(", ")}. The server will stay up, but some features may return friendly errors until they are configured.`
        )
    }

    if (!process.env.CLIENT_URL?.trim()) {
        console.warn("CLIENT_URL is not set. Falling back to http://localhost:5173 for CORS.")
    }
}

async function startServer() {
    warnMissingEnvVars()

    try {
        await prisma.$connect()
        console.log("Prisma connection ready")
    } catch (error) {
        console.warn(`Prisma connection could not be established at startup: ${error.message}`)
    }

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`)
    })
}

startServer().catch((error) => {
    console.error("Failed to start server:", error)
})
