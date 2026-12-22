import { User } from "../models/users.models.js"
import { ApiError } from "../utils/api-error.js"
import { asyncHandler } from "../utils/async-handler.js"
import jwt from "jsonwebtoken"


export const verifyJWT = asyncHandler(async (req, res, next) => {
    const cookieToken = req.cookies?.accessToken;

    const authHeader = req.headers.authorization;
    const headerToken = authHeader?.startsWith("Bearer ")
        ? authHeader.slice(7).trim()
        : null;

    const token =
        cookieToken &&
        cookieToken !== "undefined" &&
        cookieToken !== "null"
            ? cookieToken
            : headerToken;

    if (!token) {
        throw new ApiError(401, "Unauthorized - Access token missing");
    }

    let decodedToken;

    try {
        decodedToken = jwt.verify(
            token,
            process.env.ACCESS_TOKEN_SECRET
        );
    } catch {
        throw new ApiError(401, "Invalid or expired access token");
    }

    const user = await User.findById(decodedToken?._id).select(
        "-password -refreshToken -emailVerificationToken -emailVerificationExpiry"
    );

    if (!user) {
        throw new ApiError(401, "User not found");
    }

    req.user = user;
    next();
});
