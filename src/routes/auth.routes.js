import { Router } from "express";
import {registerUser} from "../controllers/auth.controllers.js"

import { validate } from "../middlewares/validator.middlewares.js";
import { userLoginValidator, UserRegisterValidator } from "../validators/index.js";

import { login } from "../controllers/auth.controllers.js";
import { verifyJWT } from "../middlewares/auth.middlewares.js";
import { logoutUser } from "../controllers/auth.controllers.js";

const router = Router()

router.route("/register").post(UserRegisterValidator(), validate, registerUser)
router.route("/login").post(userLoginValidator(),validate, login)
router.route("/logout").post(verifyJWT, logoutUser)


export default router