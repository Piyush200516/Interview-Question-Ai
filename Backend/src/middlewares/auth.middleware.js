const jwt = require("jsonwebtoken")
const prisma = require("../config/prisma")
const { getJwtSecret } = require("../utils/jwt")

async function authUser(req, res, next) {

    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({
            message: "Token not provided."
        })
    }

    const jwtSecret = getJwtSecret()

    let isTokenBlacklisted
    try {
        isTokenBlacklisted = await prisma.blacklistedToken.findUnique({
            where: { token }
        })
    } catch (error) {
        return res.status(503).json({
            message: "Authentication service is temporarily unavailable. Please try again later."
        })
    }

    if (isTokenBlacklisted) {
        return res.status(401).json({
            message: "token is invalid"
        })
    }

    try {
        const decoded = jwt.verify(token, jwtSecret)

        req.user = decoded

        next()

    } catch (err) {

        return res.status(401).json({
            message: "Invalid token."
        })
    }

}


module.exports = { authUser }
