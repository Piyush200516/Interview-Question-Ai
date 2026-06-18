const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const prisma = require("../config/prisma")
const { getJwtSecret } = require("../utils/jwt")

const isProduction = process.env.NODE_ENV === "production"
const authCookieOptions = {
    httpOnly: true,
    sameSite: isProduction ? "none" : "lax",
    secure: isProduction,
    path: "/",
    maxAge: 24 * 60 * 60 * 1000
}

function buildAuthToken(user) {
    return jwt.sign(
        { id: user.id, username: user.username },
        getJwtSecret(),
        { expiresIn: "1d" }
    )
}

/**
 * @name registerUserController
 * @description register a new user, expects username, email and password in the request body
 * @access Public
 */
async function registerUserController(req, res) {
    const { username, email, password } = req.body
    const normalizedUsername = typeof username === "string" ? username.trim() : ""
    const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : ""

    if (!normalizedUsername || !normalizedEmail || !password) {
        return res.status(400).json({
            message: "Please provide username, email and password"
        })
    }

    const isUserAlreadyExists = await prisma.user.findFirst({
        where: {
            OR: [
                { username: normalizedUsername },
                { email: normalizedEmail }
            ]
        }
    })

    if (isUserAlreadyExists) {
        return res.status(400).json({
            message: "Account already exists with this email address or username"
        })
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await prisma.user.create({
        data: {
            username: normalizedUsername,
            email: normalizedEmail,
            password: hash
        }
    })

    const token = buildAuthToken(user)
    res.cookie("token", token, authCookieOptions)


    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user.id,
            username: user.username,
            email: user.email
        }
    })

}


/**
 * @name loginUserController
 * @description login a user, expects email and password in the request body
 * @access Public
 */
async function loginUserController(req, res) {
    const { email, password } = req.body
    const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : ""

    if (!normalizedEmail || !password) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const user = await prisma.user.findUnique({
        where: { email: normalizedEmail }
    })

    if (!user) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password)

    if (!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const token = buildAuthToken(user)

    res.cookie("token", token, authCookieOptions)
    res.status(200).json({
        message: "User loggedIn successfully.",
        user: {
            id: user.id,
            username: user.username,
            email: user.email
        }
    })
}


/**
 * @name logoutUserController
 * @description clear token from user cookie and add the token in blacklist
 * @access public
 */
async function logoutUserController(req, res) {
    const token = req.cookies.token

    if (token) {
        const decodedToken = jwt.decode(token)

        await prisma.blacklistedToken.upsert({
            where: { token },
            update: {
                userId: decodedToken && typeof decodedToken === "object" ? decodedToken.id || null : null
            },
            create: {
                token,
                userId: decodedToken && typeof decodedToken === "object" ? decodedToken.id || null : null
            }
        })
    }

    res.clearCookie("token", {
        httpOnly: true,
        sameSite: isProduction ? "none" : "lax",
        secure: isProduction,
        path: "/"
    })

    res.status(200).json({
        message: "User logged out successfully"
    })
}

/**
 * @name getMeController
 * @description get the current logged in user details.
 * @access private
 */
async function getMeController(req, res) {

    const user = await prisma.user.findUnique({
        where: { id: req.user.id },
        select: {
            id: true,
            username: true,
            email: true
        }
    })

    if (!user) {
        return res.status(404).json({
            message: "User not found."
        })
    }


    res.status(200).json({
        message: "User details fetched successfully",
        user: {
            id: user.id,
            username: user.username,
            email: user.email
        }
    })

}



module.exports = {
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeController
}
