import { Router } from "express"
import { calculate_bmi, get_bmi_category } from "../domain/bmi.js"

const router = Router()

router.post("/calculate-bmi", (req, res) => {
    const weight = Number(req.body.weight)
    const height = Number(req.body.height)
    if (!Number.isFinite(weight) || weight <= 0) {
        return res.status(400).json({"error": 'Weight should be possitive number'});
    } 
    if (!Number.isFinite(height) || height <= 0) {
        return res.status(400).json({"error": 'Height should be possitive number'});
    }
    const bmi = calculate_bmi(weight, height)
    return res.status(200).json({"category": get_bmi_category(bmi), "bmi": Number(bmi.toFixed(2))})
})

export default router