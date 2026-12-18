import { ApiResponse } from "../utils/api-response.js"
import { asyncHandler } from "../utils/async-handler.js"

// const healthCheck = (req, res) => {
//     try {
//         res.status(200).json(
//             new ApiResponse(200, {
//                 message: "Server is Healthy"
//             })
//         )
//     } catch (error) { }
// }
/*
const healthCheck = async (req, res, error) => {
    const user = await getUSerFromDB()
    try {
        res.status(200).json(
            new ApiResponse(200, {
                message: "Server is Healthy"
            })
        )
    } catch (error) { 
        next(error)
    }
}*/

const healthCheck = asyncHandler(async (requestAnimationFrame, res) => {
    res
        .status(200)
        .json(new ApiResponse(200, { message: "Server is Running" }))
})
export { healthCheck }