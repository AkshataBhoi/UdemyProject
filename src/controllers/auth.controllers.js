import { User } from "../models/users.models.js"
import { ApiResponse } from "../utils/api-response.js"
import { ApiError } from "../utils/api-error.js"
import { asyncHandler } from "../utils/async-handler.js"
import { emailVerificationMailContent, sendEmail } from "../utils/mail.js"
// import { createRef } from "react"


const generateAccessAndRefreshTokens = async (userId) => {
    try {
        const user = await User.findById(userId)
        const accessTokens = user.generateAccessToken()
        const refreshTokens = user.generateRefreshToken()

        user.refreshToken = refreshToken
        await user.save({ validateBeforeSave: false })
        return (accessTokens, refreshTokens)

    } catch (error) {
        throw new ApiError(500, "Something Went Wrong while generating access Tokens")
    }
}



const registerUser = asyncHandler(async (req, res) => {
    const { email, username, password, role } = req.body

    const existedUser = await User.findOne({
        $or: [{ username }, { email }]
    })

    // username found
    if (existedUser) {
        throw new ApiError(409, "User with email or username already exists", [])
    }

    const user = await User.create({ email, password, username, isEmailVerified: false })
    // User-> mongodb variable
    // user for accessing custom functions

    const { unHashedToken, hashedToken, tokenExpiry } = user.generateTemporaryTokens();

    user.emailVerificationToken = hashedToken
    user.emailVerificationExpiry = tokenExpiry

    await user.save({ validateBeforeSave: false })

    await sendEmail(
        {
            email: user?.email,
            subject: "Please verify your email",
            mailgenContent: emailVerificationMailContent(user.username,
                `${req.protocol}://${req.get("host")}/api/v1/users/verfy-email/${unHashedToken}`
            ),
        })


    const createdUser = await User.findById(user._id).select(
        " -password -refreshtokens -emailVErificationToken -emailVerificationExpiry"
    )

    if (!createdUser) {
        throw new ApiError(500, "Something Went Wrong while registering User")
    }

    return res.status(201)
        .json(
            new ApiResponse(
                200,
                { user: createdUser },
                "User registered successfully and verification email is sent on ur email"
            )
        )
})


export { registerUser }







