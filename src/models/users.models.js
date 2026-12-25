import mongoose, { Schema } from "mongoose"
import bcrypt from "bcrypt"
import crypto from "crypto"
import jwt from "jsonwebtoken";

const userSchema = new Schema({
    avatar: {
        type: {
            url: String,
            localPath: String
        },
        default: {
            url: `https://placehold.co/300x300`,
            localPath: ``
        }
    },
    username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        index: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    fullName: {
        type: String,
        trim: true,
    },
    password: {
        type: String,
        required: [true, "Password is Required"]
    },
    isEmailVerified: {
        type: Boolean,
        default: false
    },
    refreshToken: {
        type: String,
    },
    forgotPasswordToken: {
        type: String,
    },
    forgotPasswordExpiry: {
        type: Date
    },
    emailVerificationToken: {
        type: String
    },
    emailVerificationExpiry: {
        type: Date
    }
},
    { timestamps: true, }
)


userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;

    this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.isPasswordCorrect = async function (password) {
    return await bcrypt.compare(password, this.password)
}

userSchema.methods.generateAccessToken = function () {
    return jwt.sign(
        // PAYLOAD
        {
            _id: this._id,
            email: this.email,
            username: this.username
        },
        // ACCESS TOKEN FOR ENCRYPTING  --> SECRET
        process.env.ACCESS_TOKEN_SECRET,
        // EXPIRY TIME FOR EXPIRATION 
        { expiresIn: process.env.ACCESS_TOKEN_EXPIRY }
    )
}

userSchema.methods.generateRefreshToken = function () {
    return jwt.sign(
        {
            _id: this._id,
            // email:this.email,
            // username:this.username
        },
        process.env.REFRESH_TOKEN_SECRET,

        { expiresIn: process.env.REFRESH_TOKEN_EXPIRY }
    )
}

userSchema.methods.generateTemporaryTokens = function () {
    const unHashedTokens = crypto.randomBytes(10).toString("hex")

    const hashedTokens = crypto
        .createHash("sha256")
        .update(unHashedTokens)
        .digest("hex")

    const tokenExpiry = Date.now() + (20 * 60 * 1000) //20 mins
    return { unHashedTokens, hashedTokens, tokenExpiry }
    

}

export const User = mongoose.model("User", userSchema)