const express = require("express")
const cookieParser = require("cookie-parser")
const cors = require("cors")

const app = express()
const clientOrigin = process.env.CLIENT_URL || "http://localhost:5173"
const allowedOrigins = new Set(
    [
        clientOrigin,
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ]
        .map((origin) => origin?.trim())
        .filter(Boolean)
)

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.has(origin)) {
            return callback(null, true)
        }

        return callback(new Error(`Origin ${origin} is not allowed by CORS.`))
    },
    credentials: true
}))

const authRouter = require("./routes/auth.routes")
const interviewRouter = require("./routes/interview.routes")

app.use("/api/auth", authRouter)
app.use("/api/interview", interviewRouter)

app.use((err, req, res, next) => {
    if (res.headersSent) {
        return next(err)
    }

    const statusCode = Number.isInteger(err.statusCode) ? err.statusCode : 500
    const message = err.message || "Internal server error"

    console.error(err)

    return res.status(statusCode).json({
        message
    })
})

module.exports = app
