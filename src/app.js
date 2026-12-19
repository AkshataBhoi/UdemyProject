import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
const app = express()

//Basic config

app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extented:true,limit:"16kb"}))
app.use(express.static("public"))
app.use(cookieParser())

//cors config
app.use(cors({
    origin:process.env.CORS_ORIGIN?.split(",") || `http://localhost:8080`,
    credentials:true,
    methods:["GET","POST","PUT","DELETE","PATCH","OPTIONS"],
    allowedHeaders:["Authorization","Content-Type"]
}))

app.get("/", (req, res) => {
    res.send("This is a home page")
})

//import routes
import healthCheckRouter from "./routes/healthCheck.routes.js"
import authRouter from "./routes/auth.routes.js"

app.use("/api/v1/healthcheck",healthCheckRouter)
app.use("/api/v1/auth",authRouter)



app.get("/instagram", (req, res) => {
    res.send("This is a instagram page")
})


export default app;