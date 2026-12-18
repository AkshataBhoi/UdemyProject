import dotenv from "dotenv";
import app from "./app.js"
import connectDB from "./db/dbConnection.js";
dotenv.config({
    path: "./.env"
})

const port = process.env.PORT || 3000


connectDB()
    .then(() => {
        app.listen(port, () => {
            console.log(`Example app listening on port http://localhost:${port}`)
        })
    })
    .catch((error) => {
        console.error("MonoDB Connection Error")
        process.exit(1)
    })
