import { Router } from "express"
import bmiRouter from "./bmi.js"

const api_v1_router = Router()
api_v1_router.use(bmiRouter)

export default api_v1_router