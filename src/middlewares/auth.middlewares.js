import { User } from "../models/users.models.js"
import { ApiError } from "../utils/api-error.js"
import { asyncHandler } from "../utils/async-handler.js"
import jwt from "jsonwebtoken"

export const verifyJWT = asyncHandler(async (req, res, next) => {
    const rawCookie = req.cookies?.accessToken;
    const rawHeader = req.header("Authorization");

    const token =
        rawCookie && rawCookie !== "undefined"
            ? rawCookie
            : rawHeader?.replace("Bearer ", "").trim();

    console.log("AUTH DEBUG ->", {
        hasCookie: Boolean(rawCookie),
        cookieValue: rawCookie,
        headerValue: rawHeader,
        tokenUsed: token,
    });

    if (!token || token === "undefined" || token === "null") {
        throw new ApiError(401, "Unauthorized Request - No valid token provided");
    }

    try {
        const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
        const user = await User.findById(decodedToken?._id).select(
            "-password -refreshToken -emailVerificationToken -emailVerificationExpiry"
        );

        if (!user) {
            throw new ApiError(401, "Invalid Access Token");
        }

        req.user = user;
        next();
    } catch (error) {
        console.error("JWT Verify Error:", error.message);
        throw new ApiError(401, error?.message || "Invalid Access Token");
    }
});